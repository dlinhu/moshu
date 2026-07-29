import { useState } from 'react';
import type { Folder, Document } from '../../types';
import { useDocStore } from '../../store/docStore';

interface FileTreeNodeProps {
  node: Folder;
  documents: Document[];
  childFolders: Folder[];
  depth: number;
  onContextMenu: (e: React.MouseEvent, type: 'folder' | 'document', id: string) => void;
}

export function FileTreeNode({
  node,
  documents,
  childFolders,
  depth,
  onContextMenu,
}: FileTreeNodeProps) {
  const [expanded, setExpanded] = useState(true);
  const openTab = useDocStore((s) => s.openTab);

  return (
    <div>
      <div
        style={{
          paddingLeft: `${depth * 16 + 8}px`,
          paddingRight: '8px',
          paddingTop: '4px',
          paddingBottom: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '14px',
          borderRadius: '4px',
          userSelect: 'none',
        }}
        onClick={() => setExpanded(!expanded)}
        onContextMenu={(e) => onContextMenu(e, 'folder', node.id)}
      >
        <span style={{ fontSize: '10px' }}>
          {expanded ? '▼' : '▶'}
        </span>
        <span>📁 {node.name}</span>
      </div>
      {expanded && (
        <div>
          {childFolders.map((f) => (
            <FileTreeNode
              key={f.id}
              node={f}
              documents={documents.filter((d) => d.folderId === f.id)}
              childFolders={[]}
              depth={depth + 1}
              onContextMenu={onContextMenu}
            />
          ))}
          {documents
            .filter((d) => d.folderId === node.id)
            .map((doc) => (
              <div
                key={doc.id}
                style={{
                  paddingLeft: `${(depth + 1) * 16 + 8}px`,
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
                onClick={() => openTab(doc.id)}
                onContextMenu={(e) => onContextMenu(e, 'document', doc.id)}
              >
                <span>📄 {doc.title || '未命名'}</span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}