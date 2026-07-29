import { useDocStore } from '../../store/docStore';
import { FileTreeNode } from './FileTreeNode';

interface FileTreeProps {
  onContextMenu: (e: React.MouseEvent, type: 'folder' | 'document', id: string) => void;
}

export function FileTree({ onContextMenu }: FileTreeProps) {
  const documents = useDocStore((s) => s.documents);
  const folders = useDocStore((s) => s.folders);

  const rootFolders = folders.filter((f) => f.parentId === null);
  const rootDocuments = documents.filter((d) => d.folderId === null);

  return (
    <div style={{ padding: '4px 0', overflow: 'auto', flex: 1 }}>
      {rootFolders.map((f) => (
        <FileTreeNode
          key={f.id}
          node={f}
          documents={documents.filter((d) => d.folderId === f.id)}
          childFolders={folders.filter((child) => child.parentId === f.id)}
          depth={0}
          onContextMenu={onContextMenu}
        />
      ))}
      {rootDocuments.map((doc) => (
        <div
          key={doc.id}
          style={{
            paddingLeft: '8px',
            paddingRight: '8px',
            paddingTop: '3px',
            paddingBottom: '3px',
            cursor: 'pointer',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            borderRadius: '4px',
          }}
          onClick={() => useDocStore.getState().openTab(doc.id)}
          onContextMenu={(e) => onContextMenu(e, 'document', doc.id)}
        >
          <span>📄 {doc.title || '未命名'}</span>
        </div>
      ))}
    </div>
  );
}