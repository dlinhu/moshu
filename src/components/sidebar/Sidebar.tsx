import { useState, useCallback } from 'react';
import { FileTree } from './FileTree';
import { ContextMenu } from './ContextMenu';
import { OutlineView } from './OutlineView';
import { SnippetView } from './SnippetView';
import { MindmapView } from './MindmapView';
import { useDocStore } from '../../store/docStore';

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  type: 'folder' | 'document' | null;
  id: string | null;
}

export function Sidebar() {
  const [menu, setMenu] = useState<ContextMenuState>({
    visible: false, x: 0, y: 0, type: null, id: null,
  });
  const [activeTab, setActiveTab] = useState<'files' | 'outline' | 'snippets' | 'mindmap'>('files');
  const addDocument = useDocStore((s) => s.addDocument);
  const openTab = useDocStore((s) => s.openTab);
  const removeDocument = useDocStore((s) => s.removeDocument);
  const addFolder = useDocStore((s) => s.addFolder);
  const removeFolder = useDocStore((s) => s.removeFolder);
  const updateFolder = useDocStore((s) => s.updateFolder);
  const updateDocument = useDocStore((s) => s.updateDocument);
  const documents = useDocStore((s) => s.documents);
  const activeTabId = useDocStore((s) => s.activeTabId);

  const activeDoc = documents.find((d) => d.id === activeTabId);

  // 处理片段插入
  const handleInsertSnippet = useCallback((content: string) => {
    if (!activeDoc) return;
    // 触发插入事件
    window.dispatchEvent(new CustomEvent('insert-snippet', { detail: content }));
  }, [activeDoc]);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent, type: 'folder' | 'document', id: string) => {
      e.preventDefault();
      setMenu({ visible: true, x: e.clientX, y: e.clientY, type, id });
    },
    []
  );

  const handleNewDocument = () => {
    const id = `doc-${Date.now()}`;
    addDocument({
      id, title: '新文档', content: '', folderId: null,
      createdAt: Date.now(), updatedAt: Date.now(), isDraft: false, sortOrder: 0,
    });
    openTab(id);
  };

  const handleNewFolder = () => {
    const name = prompt('文件夹名称:');
    if (!name) return;
    const id = `folder-${Date.now()}`;
    addFolder({ id, name, parentId: null, sortOrder: 0 });
  };

  const handleRename = () => {
    if (!menu.id) return;
    const newName = prompt('新名称:');
    if (!newName) return;
    if (menu.type === 'folder') {
      updateFolder(menu.id, { name: newName });
    } else {
      updateDocument(menu.id, { title: newName });
    }
  };

  const handleDelete = () => {
    if (!menu.id) return;
    if (menu.type === 'folder') {
      removeFolder(menu.id);
    } else {
      removeDocument(menu.id);
    }
  };

  const menuItems =
    menu.type === 'folder'
      ? [
          { label: '新建文档', action: handleNewDocument },
          { label: '新建文件夹', action: handleNewFolder },
          { label: '重命名', action: handleRename },
          { label: '删除', action: handleDelete },
        ]
      : [
          { label: '重命名', action: handleRename },
          { label: '删除', action: handleDelete },
        ];

  return (
    <div
      style={{
        width: '240px',
        minWidth: '180px',
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <button
          onClick={() => setActiveTab('files')}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: activeTab === 'files' ? 'var(--bg-primary)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'files' ? '2px solid var(--accent-color)' : '2px solid transparent',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            color: activeTab === 'files' ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}
        >
          文件
        </button>
        <button
          onClick={() => setActiveTab('outline')}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: activeTab === 'outline' ? 'var(--bg-primary)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'outline' ? '2px solid var(--accent-color)' : '2px solid transparent',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            color: activeTab === 'outline' ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}
        >
          大纲
        </button>
        <button
          onClick={() => setActiveTab('snippets')}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: activeTab === 'snippets' ? 'var(--bg-primary)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'snippets' ? '2px solid var(--accent-color)' : '2px solid transparent',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            color: activeTab === 'snippets' ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}
        >
          片段
        </button>
        <button
          onClick={() => setActiveTab('mindmap')}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: activeTab === 'mindmap' ? 'var(--bg-primary)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'mindmap' ? '2px solid var(--accent-color)' : '2px solid transparent',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            color: activeTab === 'mindmap' ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}
        >
          脑图
        </button>
      </div>
      {activeTab === 'files' ? (
        <>
          <div
            style={{
              padding: '8px 12px',
              fontWeight: 600,
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--text-secondary)',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>文件</span>
            <span style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleNewDocument}
                title="新建文档"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-secondary)', fontSize: '14px',
                }}
              >
                +📄
              </button>
              <button
                onClick={handleNewFolder}
                title="新建文件夹"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-secondary)', fontSize: '14px',
                }}
              >
                +📁
              </button>
            </span>
          </div>
          <FileTree onContextMenu={handleContextMenu} />
        </>
      ) : activeTab === 'outline' ? (
        <OutlineView content={activeDoc?.content || ''} />
      ) : activeTab === 'snippets' ? (
        <SnippetView onInsert={handleInsertSnippet} />
      ) : (
        <MindmapView content={activeDoc?.content || ''} />
      )}
      {menu.visible && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          items={menuItems}
          onClose={() => setMenu((m) => ({ ...m, visible: false }))}
        />
      )}
    </div>
  );
}