import { useMemo } from 'react';

interface Heading {
  level: number;
  text: string;
  line: number;
}

interface OutlineViewProps {
  content: string;
}

export function OutlineView({ content }: OutlineViewProps) {
  const headings = useMemo(() => {
    const result: Heading[] = [];

    const lines = content.split('\n');
    lines.forEach((line, index) => {
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        result.push({
          level: headingMatch[1].length,
          text: headingMatch[2].trim(),
          line: index,
        });
      }
    });

    return result;
  }, [content]);

  const handleHeadingClick = (heading: Heading, index: number) => {
    window.dispatchEvent(
      new CustomEvent('editor-scroll-to-line', { 
        detail: { line: heading.line, headingIndex: index } 
      })
    );
  };

  if (headings.length === 0) {
    return (
      <div
        style={{
          padding: '12px',
          color: 'var(--text-secondary)',
          fontSize: '13px',
        }}
      >
        暂无标题
      </div>
    );
  }

  return (
    <div style={{ padding: '8px 0', height: '100%', overflow: 'auto' }}>
      {headings.map((heading, index) => (
        <div
          key={index}
          onClick={() => handleHeadingClick(heading, index)}
          style={{
            padding: '6px 12px',
            paddingLeft: `${12 + (heading.level - 1) * 12}px`,
            cursor: 'pointer',
            fontSize: '13px',
            color: 'var(--text-primary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--bg-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          {heading.text}
        </div>
      ))}
    </div>
  );
}