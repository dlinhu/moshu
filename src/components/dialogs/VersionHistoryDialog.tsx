import { useState, useEffect } from 'react';
import type { DocumentVersion } from '../../types';
import { getVersions, saveVersion } from '../../db';

interface VersionHistoryDialogProps {
  documentId: string;
  currentContent: string;
  onRestore: (content: string) => void;
  onClose: () => void;
}

export function VersionHistoryDialog({
  documentId,
  currentContent,
  onRestore,
  onClose,
}: VersionHistoryDialogProps) {
  const [versions, setVersions] = useState<DocumentVersion[]>([]);
  const [selectedVersion, setSelectedVersion] = useState<DocumentVersion | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVersions();
  }, [documentId]);

  const loadVersions = async () => {
    setLoading(true);
    const data = await getVersions(documentId);
    // 按时间降序排列
    setVersions(data.sort((a, b) => b.createdAt - a.createdAt));
    setLoading(false);
  };

  // 手动保存版本
  const handleSaveVersion = async () => {
    const version: DocumentVersion = {
      id: crypto.randomUUID(),
      documentId,
      content: currentContent,
      createdAt: Date.now(),
    };
    await saveVersion(version);
    await loadVersions();
  };

  // 恢复版本
  const handleRestore = () => {
    if (!selectedVersion) return;
    if (!confirm('确定要恢复到选中的版本吗？当前内容将被替换。')) return;
    onRestore(selectedVersion.content);
    onClose();
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  // 计算内容差异预览
  const getPreview = (content: string) => {
    const lines = content.split('\n').slice(0, 5);
    return lines.join('\n') + (content.split('\n').length > 5 ? '\n...' : '');
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-primary)',
          borderRadius: '8px',
          width: '700px',
          maxWidth: '90vw',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 标题栏 */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h3 style={{ margin: 0 }}>版本历史</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleSaveVersion}
              style={{
                padding: '6px 12px',
                background: 'var(--accent-color)',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              保存当前版本
            </button>
            <button
              onClick={onClose}
              style={{
                padding: '6px 12px',
                background: 'transparent',
                border: '1px solid var(--border-color)',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px',
                color: 'var(--text-primary)',
              }}
            >
              关闭
            </button>
          </div>
        </div>

        {/* 内容区 */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* 版本列表 */}
          <div
            style={{
              width: '250px',
              borderRight: '1px solid var(--border-color)',
              overflow: 'auto',
            }}
          >
            {loading ? (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                加载中...
              </div>
            ) : versions.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                暂无历史版本
              </div>
            ) : (
              versions.map((version) => (
                <div
                  key={version.id}
                  onClick={() => setSelectedVersion(version)}
                  style={{
                    padding: '12px 16px',
                    cursor: 'pointer',
                    background: selectedVersion?.id === version.id ? 'var(--bg-secondary)' : 'transparent',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 500 }}>
                    {formatTime(version.createdAt)}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'var(--text-secondary)',
                      marginTop: '4px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {getPreview(version.content)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* 版本预览 */}
          <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>
            {selectedVersion ? (
              <div>
                <div
                  style={{
                    marginBottom: '12px',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {formatTime(selectedVersion.createdAt)}
                </div>
                <pre
                  style={{
                    background: 'var(--bg-secondary)',
                    padding: '12px',
                    borderRadius: '4px',
                    overflow: 'auto',
                    fontSize: '12px',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {selectedVersion.content}
                </pre>
              </div>
            ) : (
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                }}
              >
                选择一个版本查看内容
              </div>
            )}
          </div>
        </div>

        {/* 底部操作栏 */}
        {selectedVersion && (
          <div
            style={{
              padding: '12px 20px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <button
              onClick={handleRestore}
              style={{
                padding: '8px 16px',
                background: 'var(--success-color)',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              恢复此版本
            </button>
          </div>
        )}
      </div>
    </div>
  );
}