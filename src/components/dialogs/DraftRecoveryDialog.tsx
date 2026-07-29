import { useEffect, useRef } from 'react';
import { useDraftRecovery } from '../../hooks/useDraftRecovery';
import { deleteDocument, updateDocument } from '../../db';
import { useDocStore } from '../../store/docStore';

interface DraftRecoveryDialogProps {
  onClose: () => void;
}

export function DraftRecoveryDialog({ onClose }: DraftRecoveryDialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { drafts, clearDrafts } = useDraftRecovery();
  const addDocument = useDocStore((s) => s.addDocument);
  const documents = useDocStore((s) => s.documents);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const handleRestore = async (draftId: string) => {
    try {
      // 从 IndexedDB 获取文档内容
      const doc = drafts.find((d) => d.id === draftId);
      if (!doc) return;

      // 清除 isDraft 标记
      await updateDocument(draftId, { isDraft: false });

      // 添加到 store（如果不在的话）
      const exists = documents.find((d) => d.id === draftId);
      if (!exists) {
        const { getDocument } = await import('../../db');
        const fullDoc = await getDocument(draftId);
        if (fullDoc) {
          addDocument(fullDoc);
        }
      }

      // 清除本地 drafts 列表
      clearDrafts();
    } catch (err) {
      console.error('恢复草稿失败:', err);
    }
  };

  const handleDiscard = async (draftId: string) => {
    try {
      await deleteDocument(draftId);
      clearDrafts();
    } catch (err) {
      console.error('删除草稿失败:', err);
    }
  };

  const handleIgnoreAll = () => {
    clearDrafts();
    onClose();
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-CN');
  };

  if (drafts.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        ref={ref}
        style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          minWidth: '400px',
          maxWidth: '600px',
          padding: '20px',
        }}
      >
        <h3
          style={{
            margin: '0 0 16px 0',
            fontSize: '16px',
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          📝 发现未保存的草稿
        </h3>
        <div
          style={{
            maxHeight: '300px',
            overflowY: 'auto',
          }}
        >
          {drafts.map((draft) => (
            <div
              key={draft.id}
              style={{
                padding: '12px',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                marginBottom: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  {draft.title || '未命名文档'}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  最后编辑: {formatDate(draft.updatedAt)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleRestore(draft.id)}
                  style={{
                    padding: '6px 12px',
                    background: 'var(--accent-color)',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: '#fff',
                  }}
                >
                  恢复
                </button>
                <button
                  onClick={() => handleDiscard(draft.id)}
                  style={{
                    padding: '6px 12px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  丢弃
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '16px', textAlign: 'right' }}>
          <button
            onClick={handleIgnoreAll}
            style={{
              padding: '8px 16px',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}
          >
            全部忽略
          </button>
        </div>
      </div>
    </div>
  );
}