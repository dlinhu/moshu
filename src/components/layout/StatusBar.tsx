import { useUIStore } from '../../store/uiStore';
import { useDocStore } from '../../store/docStore';

function countWords(text: string) {
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
  const chars = text.length;
  const lines = text.split('\n').length;
  return { chineseChars, englishWords, chars, lines };
}

export function StatusBar() {
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const documents = useDocStore((s) => s.documents);
  const tabs = useDocStore((s) => s.tabs);
  const activeTabId = useDocStore((s) => s.activeTabId);

  const activeDoc = documents.find((d) => d.id === activeTabId);
  const stats = activeDoc ? countWords(activeDoc.content) : { chineseChars: 0, englishWords: 0, chars: 0, lines: 0 };
  const wordCount = stats.chineseChars + stats.englishWords;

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
      {activeDoc && (
        <span>字数: {wordCount} | 字符: {stats.chars} | 行数: {stats.lines}</span>
      )}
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