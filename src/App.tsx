import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { DiffView } from './components/diff/DiffView';
import { DraftRecoveryDialog } from './components/dialogs/DraftRecoveryDialog';
import { MenuBar } from './components/menu/MenuBar';
import { SearchPanel } from './components/search/SearchPanel';
import { ShortcutPanel } from './components/shortcuts/ShortcutPanel';
import { useUIStore } from './store/uiStore';
import { useAutosave } from './hooks/useAutosave';
import { useAutoVersion } from './hooks/useAutoVersion';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { initDB } from './db';
import './styles/print.css';
import './styles/menu.css';

function App() {
  const [dbReady, setDbReady] = useState(false);
  const [showDraftRecovery, setShowDraftRecovery] = useState(false);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showShortcutPanel, setShowShortcutPanel] = useState(false);
  const theme = useUIStore((s) => s.theme);
  const readingMode = useUIStore((s) => s.readingMode);

  useAutosave();
  useAutoVersion();
  useKeyboardShortcuts();

  useEffect(() => {
    initDB().then(() => {
      setDbReady(true);
      // 数据库初始化后检查是否有草稿
      setShowDraftRecovery(true);
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleToggleSearch = () => setShowSearchPanel((s) => !s);
    const handleToggleShortcut = () => setShowShortcutPanel((s) => !s);

    window.addEventListener('toggle-search-panel', handleToggleSearch);
    window.addEventListener('toggle-shortcut-panel', handleToggleShortcut);

    return () => {
      window.removeEventListener('toggle-search-panel', handleToggleSearch);
      window.removeEventListener('toggle-shortcut-panel', handleToggleShortcut);
    };
  }, []);

  if (!dbReady) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
        }}
      >
        正在初始化...
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {!readingMode && <MenuBar />}
      <Layout />
      <DiffView />
      {showDraftRecovery && (
        <DraftRecoveryDialog onClose={() => setShowDraftRecovery(false)} />
      )}
      {showSearchPanel && (
        <SearchPanel onClose={() => setShowSearchPanel(false)} />
      )}
      {showShortcutPanel && (
        <ShortcutPanel onClose={() => setShowShortcutPanel(false)} />
      )}
    </ErrorBoundary>
  );
}

export default App;