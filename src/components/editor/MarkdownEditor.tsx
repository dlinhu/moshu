import { useMemo, useRef, useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import type { ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import { undo, redo } from '@codemirror/commands';
import { useUIStore } from '../../store/uiStore';
import { useImageUpload } from '../../hooks/useImageUpload';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function MarkdownEditor({ value, onChange, placeholder }: MarkdownEditorProps) {
  const theme = useUIStore((s) => s.theme);
  const editorRef = useRef<ReactCodeMirrorRef>(null);
  const { uploadImage, uploads } = useImageUpload();
  const [isDragging, setIsDragging] = useState(false);

  const extensions = useMemo(
    () => [
      markdown({ base: markdownLanguage }),
      EditorView.lineWrapping,
      ...(theme === 'dark' ? [oneDark] : []),
    ],
    [theme]
  );

  useEffect(() => {
    const handleUndo = () => {
      const view = editorRef.current?.view;
      if (view) {
        undo(view);
      }
    };

    const handleRedo = () => {
      const view = editorRef.current?.view;
      if (view) {
        redo(view);
      }
    };

    const handleScrollToLine = (e: CustomEvent<{ line: number }>) => {
      const view = editorRef.current?.view;
      if (view) {
        const line = e.detail.line;
        const pos = view.state.doc.line(line + 1)?.from ?? 0;
        view.dispatch({
          effects: EditorView.scrollIntoView(pos, { y: 'center' }),
        });
      }
    };

    // 处理片段插入
    const handleInsertSnippet = (e: CustomEvent<string>) => {
      const view = editorRef.current?.view;
      if (view) {
        const content = e.detail;
        const { from, to } = view.state.selection.main;
        view.dispatch({
          changes: { from, to, insert: content },
          selection: { anchor: from + content.length },
        });
        view.focus();
      }
    };

    window.addEventListener('editor-undo', handleUndo);
    window.addEventListener('editor-redo', handleRedo);
    window.addEventListener('editor-scroll-to-line', handleScrollToLine as EventListener);
    window.addEventListener('insert-snippet', handleInsertSnippet as EventListener);

    return () => {
      window.removeEventListener('editor-undo', handleUndo);
      window.removeEventListener('editor-redo', handleRedo);
      window.removeEventListener('editor-scroll-to-line', handleScrollToLine as EventListener);
      window.removeEventListener('insert-snippet', handleInsertSnippet as EventListener);
    };
  }, []);

  // 处理拖拽
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes('Files')) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith('image/')
    );

    for (const file of files) {
      const url = await uploadImage(file);
      if (url) {
        // 插入Markdown图片语法
        const imageMd = `![${file.name}](${url})\n`;
        window.dispatchEvent(new CustomEvent('insert-snippet', { detail: imageMd }));
      }
    }
  };

  // 处理粘贴
  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const url = await uploadImage(file);
          if (url) {
            const imageMd = `![${file.name}](${url})\n`;
            window.dispatchEvent(new CustomEvent('insert-snippet', { detail: imageMd }));
          }
        }
        break;
      }
    }
  };

  return (
    <div
      style={{ height: '100%', position: 'relative' }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CodeMirror
        ref={editorRef}
        value={value}
        onChange={onChange}
        extensions={extensions}
        theme={theme === 'dark' ? 'dark' : 'light'}
        placeholder={placeholder ?? '开始编写 Markdown...'}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: false,
          searchKeymap: true,
        }}
        style={{ height: '100%', overflow: 'auto' }}
        onPaste={handlePaste}
      />

      {/* 拖拽提示遮罩 */}
      {isDragging && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 102, 204, 0.1)',
            border: '2px dashed var(--accent-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div style={{ color: 'var(--accent-color)', fontSize: '18px' }}>
            拖放图片到这里上传
          </div>
        </div>
      )}

      {/* 上传进度提示 */}
      {uploads.some((u) => u.status === 'uploading') && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            padding: '8px 12px',
            fontSize: '12px',
            zIndex: 10,
          }}
        >
          正在上传图片...
        </div>
      )}
    </div>
  );
}