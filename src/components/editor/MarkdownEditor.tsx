import { useMemo, useRef, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import type { ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import { undo, redo } from '@codemirror/commands';
import { useUIStore } from '../../store/uiStore';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function MarkdownEditor({ value, onChange, placeholder }: MarkdownEditorProps) {
  const theme = useUIStore((s) => s.theme);
  const editorRef = useRef<ReactCodeMirrorRef>(null);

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

    window.addEventListener('editor-undo', handleUndo);
    window.addEventListener('editor-redo', handleRedo);

    return () => {
      window.removeEventListener('editor-undo', handleUndo);
      window.removeEventListener('editor-redo', handleRedo);
    };
  }, []);

  return (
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
    />
  );
}