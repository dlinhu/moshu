import { useEffect, useRef } from 'react';
import { exportMarkdown, exportHTML, exportPDF, exportWord, exportPNG } from '../../utils/export';

interface ExportDialogProps {
  content: string;
  title: string;
  onClose: () => void;
}

export function ExportDialog({ content, title, onClose }: ExportDialogProps) {
  const ref = useRef<HTMLDivElement>(null);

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

  const handleExportMarkdown = () => {
    exportMarkdown(content, title);
    onClose();
  };

  const handleExportHTML = () => {
    exportHTML(content, title);
    onClose();
  };

  const handleExportPDF = () => {
    exportPDF();
    onClose();
  };

  const handleExportWord = async () => {
    await exportWord(content, title);
    onClose();
  };

  const handleExportPNG = async () => {
    await exportPNG(title);
    onClose();
  };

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
          minWidth: '320px',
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
          导出文档
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            onClick={handleExportMarkdown}
            style={{
              padding: '10px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: 'var(--text-primary)',
              textAlign: 'left',
            }}
          >
            📄 Markdown (.md)
          </button>
          <button
            onClick={handleExportHTML}
            style={{
              padding: '10px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: 'var(--text-primary)',
              textAlign: 'left',
            }}
          >
            🌐 HTML (.html)
          </button>
          <button
            onClick={handleExportPDF}
            style={{
              padding: '10px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: 'var(--text-primary)',
              textAlign: 'left',
            }}
          >
            🖨️ PDF (打印)
          </button>
          <button
            onClick={handleExportWord}
            style={{
              padding: '10px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: 'var(--text-primary)',
              textAlign: 'left',
            }}
          >
            📝 Word (.docx)
          </button>
          <button
            onClick={handleExportPNG}
            style={{
              padding: '10px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: 'var(--text-primary)',
              textAlign: 'left',
            }}
          >
            🖼️ PNG 图片
          </button>
        </div>
        <div style={{ marginTop: '16px', textAlign: 'right' }}>
          <button
            onClick={onClose}
            style={{
              padding: '6px 16px',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
}