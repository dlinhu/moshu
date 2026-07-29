interface EditorToolbarProps {
  onInsert: (before: string, after?: string) => void;
  onTable?: () => void;
}

const TOOLS = [
  { label: 'B', title: '加粗', before: '**', after: '**' },
  { label: 'I', title: '斜体', before: '*', after: '*' },
  { label: 'H', title: '标题', before: '## ' },
  { label: '🔗', title: '链接', before: '[', after: '](url)' },
  { label: '🖼', title: '图片', before: '![alt](', after: 'url)' },
  { label: '```', title: '代码块', before: '```\n', after: '\n```' },
  { label: '•', title: '无序列表', before: '- ' },
  { label: '1.', title: '有序列表', before: '1. ' },
  { label: '>', title: '引用', before: '> ' },
  { label: '▦', title: '表格', action: 'table' },
];

export function EditorToolbar({ onInsert, onTable }: EditorToolbarProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '4px',
        padding: '4px 8px',
        borderBottom: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
      }}
    >
      {TOOLS.map((tool) => (
        <button
          key={tool.label}
          title={tool.title}
          onClick={() => {
            if (tool.action === 'table') {
              onTable?.();
            } else {
              onInsert(tool.before!, tool.after);
            }
          }}
          style={{
            padding: '4px 8px',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          {tool.label}
        </button>
      ))}
    </div>
  );
}