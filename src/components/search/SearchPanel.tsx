import { useState, useMemo } from 'react';
import { useDocStore } from '../../store/docStore';

interface SearchResult {
  docId: string;
  docTitle: string;
  line: number;
  snippet: string;
}

interface SearchPanelProps {
  onClose: () => void;
}

export function SearchPanel({ onClose }: SearchPanelProps) {
  const [keyword, setKeyword] = useState('');
  const documents = useDocStore((s) => s.documents);
  const openTab = useDocStore((s) => s.openTab);

  const results = useMemo(() => {
    if (!keyword.trim()) return [];

    const searchResults: SearchResult[] = [];
    const lowerKeyword = keyword.toLowerCase();

    documents.forEach((doc) => {
      const lines = doc.content.split('\n');
      lines.forEach((line, index) => {
        if (line.toLowerCase().includes(lowerKeyword)) {
          const snippetStart = Math.max(0, line.toLowerCase().indexOf(lowerKeyword) - 20);
          const snippetEnd = Math.min(line.length, snippetStart + keyword.length + 40);
          const snippet = line.slice(snippetStart, snippetEnd);

          searchResults.push({
            docId: doc.id,
            docTitle: doc.title,
            line: index,
            snippet: snippetStart > 0 ? `...${snippet}...` : `${snippet}...`,
          });
        }
      });
    });

    return searchResults.slice(0, 50);
  }, [keyword, documents]);

  const handleResultClick = (docId: string, line: number) => {
    openTab(docId);
    window.dispatchEvent(
      new CustomEvent('editor-scroll-to-line', { detail: { line } })
    );
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '100px',
        right: '20px',
        width: '400px',
        maxHeight: '500px',
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 1001,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          padding: '12px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索所有文档..."
          autoFocus
          style={{
            flex: 1,
            padding: '8px 12px',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            fontSize: '14px',
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
          }}
        />
        <button
          onClick={onClose}
          style={{
            padding: '4px 8px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '18px',
            color: 'var(--text-secondary)',
          }}
        >
          ×
        </button>
      </div>
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px',
        }}
      >
        {keyword.trim() && results.length === 0 && (
          <div
            style={{
              padding: '12px',
              color: 'var(--text-secondary)',
              fontSize: '13px',
              textAlign: 'center',
            }}
          >
            未找到匹配结果
          </div>
        )}
        {results.map((result, index) => (
          <div
            key={`${result.docId}-${result.line}-${index}`}
            onClick={() => handleResultClick(result.docId, result.line)}
            style={{
              padding: '10px 12px',
              cursor: 'pointer',
              borderRadius: '4px',
              marginBottom: '4px',
              background: 'var(--bg-secondary)',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--bg-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--bg-secondary)';
            }}
          >
            <div
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              {result.docTitle} (行 {result.line + 1})
            </div>
            <div
              style={{
                fontSize: '12px',
                color: 'var(--text-secondary)',
                fontFamily: 'monospace',
              }}
            >
              {result.snippet}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}