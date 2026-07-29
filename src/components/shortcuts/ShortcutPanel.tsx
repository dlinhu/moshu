import { useEffect, useRef } from 'react';

interface ShortcutItem {
  key: string;
  action: string;
}

interface ShortcutCategory {
  category: string;
  items: ShortcutItem[];
}

const shortcuts: ShortcutCategory[] = [
  {
    category: '文件操作',
    items: [
      { key: 'Ctrl+N', action: '新建文档' },
      { key: 'Ctrl+O', action: '打开文件' },
      { key: 'Ctrl+S', action: '保存' },
      { key: 'Ctrl+Shift+S', action: '另存为' },
      { key: 'Ctrl+Shift+E', action: '导出' },
    ],
  },
  {
    category: '编辑操作',
    items: [
      { key: 'Ctrl+Z', action: '撤销' },
      { key: 'Ctrl+Y', action: '重做' },
    ],
  },
  {
    category: '视图操作',
    items: [
      { key: 'Ctrl+B', action: '切换侧边栏' },
      { key: 'Ctrl+Shift+T', action: '切换主题' },
      { key: 'Ctrl+Shift+F', action: '全文搜索' },
      { key: 'Ctrl+/', action: '显示快捷键' },
    ],
  },
];

interface ShortcutPanelProps {
  onClose: () => void;
}

export function ShortcutPanel({ onClose }: ShortcutPanelProps) {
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
        zIndex: 1002,
      }}
    >
      <div
        ref={ref}
        style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          minWidth: '400px',
          maxWidth: '500px',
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
          快捷键
        </h3>
        {shortcuts.map((category) => (
          <div key={category.category} style={{ marginBottom: '16px' }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                textTransform: 'uppercase',
              }}
            >
              {category.category}
            </div>
            {category.items.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '6px 0',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                <span style={{ color: 'var(--text-primary)', fontSize: '13px' }}>
                  {item.action}
                </span>
                <kbd
                  style={{
                    background: 'var(--bg-secondary)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    color: 'var(--text-primary)',
                  }}
                >
                  {item.key}
                </kbd>
              </div>
            ))}
          </div>
        ))}
        <div style={{ marginTop: '16px', textAlign: 'right' }}>
          <button
            onClick={onClose}
            style={{
              padding: '6px 16px',
              background: 'var(--accent-color)',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px',
              color: '#ffffff',
            }}
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}