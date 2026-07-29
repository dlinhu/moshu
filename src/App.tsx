import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { DiffView } from './components/diff/DiffView';
import { useUIStore } from './store/uiStore';
import { initDB } from './db';

function App() {
  const [dbReady, setDbReady] = useState(false);
  const theme = useUIStore((s) => s.theme);

  useEffect(() => {
    initDB().then(() => setDbReady(true));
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
      <Layout />
      <DiffView />
    </ErrorBoundary>
  );
}

export default App;