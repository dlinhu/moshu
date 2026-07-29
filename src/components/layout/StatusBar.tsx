import { useUIStore } from '../../store/uiStore';
import { useDocStore } from '../../store/docStore';

export function StatusBar() {
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const documents = useDocStore((s) => s.documents);
  const tabs = useDocStore((s) => s.tabs);

  return (
    <div
      style={{
        height: '22px',
        background: 'var(--accent-color)',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        padding: '0 8px',
        fontSize: '11px',
        gap: '16px',
      }}
    >
      <span>{documents.length} 个文档</span>
      <span>{tabs.length} 个标签页</span>
      <span style={{ flex: 1 }} />
      <button
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        style={{
          background: 'none', border: 'none', color: '#ffffff',
          cursor: 'pointer', fontSize: '11px',
        }}
      >
        {theme === 'light' ? '🌙 暗色' : '☀️ 亮色'}
      </button>
      <button
        onClick={toggleSidebar}
        style={{
          background: 'none', border: 'none', color: '#ffffff',
          cursor: 'pointer', fontSize: '11px',
        }}
      >
        侧边栏
      </button>
    </div>
  );
}