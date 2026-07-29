import { useState } from 'react';
import { useUIStore } from '../../store/uiStore';
import { useDocStore } from '../../store/docStore';
import { MarkdownEditor } from './MarkdownEditor';
import { MarkdownPreview } from '../preview/MarkdownPreview';
import { EditorToolbar } from './EditorToolbar';
import { ResizeHandle } from './ResizeHandle';
import { TableGeneratorDialog } from '../dialogs/TableGeneratorDialog';

export function EditorArea() {
  const editorMode = useUIStore((s) => s.editorMode);
  const splitRatio = useUIStore((s) => s.splitRatio);
  const setSplitRatio = useUIStore((s) => s.setSplitRatio);
  const activeTabId = useDocStore((s) => s.activeTabId);
  const documents = useDocStore((s) => s.documents);
  const updateDocument = useDocStore((s) => s.updateDocument);
  const markTabDirty = useDocStore((s) => s.markTabDirty);
  const [showTableDialog, setShowTableDialog] = useState(false);

  const activeDoc = documents.find((d) => d.id === activeTabId);

  if (!activeDoc) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          fontSize: '16px',
        }}
      >
        选择一个文档开始编辑
      </div>
    );
  }

  const handleChange = (value: string) => {
    updateDocument(activeDoc.id, { content: value });
    markTabDirty(activeDoc.id, true);
  };

  const handleInsert = (before: string, after?: string) => {
    // 通过 ref 或者状态获取当前光标位置并插入文本
    // CodeMirror 6 通过 view.dispatch 插入, 简化处理: 追加到末尾
    handleChange(activeDoc.content + before + (after ?? ''));
  };

  // 表格插入处理
  const handleTableInsert = (table: string) => {
    // 通过事件触发插入
    window.dispatchEvent(new CustomEvent('insert-snippet', { detail: table + '\n' }));
  };

  if (editorMode === 'edit-only') {
    return (
      <>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <EditorToolbar onInsert={handleInsert} onTable={() => setShowTableDialog(true)} />
          <div style={{ flex: 1, height: 0, minHeight: 0 }}>
            <MarkdownEditor value={activeDoc.content} onChange={handleChange} />
          </div>
        </div>
        {showTableDialog && (
          <TableGeneratorDialog onInsert={handleTableInsert} onClose={() => setShowTableDialog(false)} />
        )}
      </>
    );
  }

  if (editorMode === 'preview-only') {
    return (
      <div style={{ flex: 1, overflow: 'auto', padding: '1rem' }}>
        <MarkdownPreview content={activeDoc.content} />
      </div>
    );
  }

  if (editorMode === 'wysiwyg') {
    return (
      <>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <EditorToolbar onInsert={handleInsert} onTable={() => setShowTableDialog(true)} />
          <div style={{ flex: 1, height: 0, minHeight: 0 }}>
            <MarkdownEditor value={activeDoc.content} onChange={handleChange} />
          </div>
        </div>
        {showTableDialog && (
          <TableGeneratorDialog onInsert={handleTableInsert} onClose={() => setShowTableDialog(false)} />
        )}
      </>
    );
  }

  // split mode (default)
  return (
    <>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <EditorToolbar onInsert={handleInsert} onTable={() => setShowTableDialog(true)} />
        <div style={{ flex: 1, display: 'flex', height: 0, minHeight: 0 }}>
          <div style={{ flex: splitRatio, height: '100%', overflow: 'hidden' }}>
            <MarkdownEditor value={activeDoc.content} onChange={handleChange} />
          </div>
          <ResizeHandle onResize={setSplitRatio} />
          <div
            style={{
              flex: 1 - splitRatio,
              height: '100%',
              overflow: 'auto',
              padding: '0 1rem',
            }}
          >
            <MarkdownPreview content={activeDoc.content} />
          </div>
        </div>
      </div>
      {showTableDialog && (
        <TableGeneratorDialog onInsert={handleTableInsert} onClose={() => setShowTableDialog(false)} />
      )}
    </>
  );
}