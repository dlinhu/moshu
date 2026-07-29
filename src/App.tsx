import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { DiffView } from './components/diff/DiffView';
import { DraftRecoveryDialog } from './components/dialogs/DraftRecoveryDialog';
import { MenuBar } from './components/menu/MenuBar';
import { useUIStore } from './store/uiStore';
import { useAutosave } from './hooks/useAutosave';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { initDB } from './db';
import './styles/print.css';
import './styles/menu.css';

function App() {
  const [dbReady, setDbReady] = useState(false);
  const [showDraftRecovery, setShowDraftRecovery] = useState(false);
  const theme = useUIStore((s) => s.theme);

  useAutosave();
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
      <MenuBar />
      <Layout />
      <DiffView />
      {showDraftRecovery && (
        <DraftRecoveryDialog onClose={() => setShowDraftRecovery(false)} />
      )}
    </ErrorBoundary>
  );
}

export default App;