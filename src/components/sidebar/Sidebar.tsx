import { useState, useCallback } from 'react';
import { FileTree } from './FileTree';
import { ContextMenu } from './ContextMenu';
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
  const addDocument = useDocStore((s) => s.addDocument);
  const openTab = useDocStore((s) => s.openTab);
  const removeDocument = useDocStore((s) => s.removeDocument);
  const addFolder = useDocStore((s) => s.addFolder);
  const removeFolder = useDocStore((s) => s.removeFolder);
  const updateFolder = useDocStore((s) => s.updateFolder);
  const updateDocument = useDocStore((s) => s.updateDocument);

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