import { ErrorBoundary } from './components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <div className="app" data-theme="light">
        <div className="app-layout">
          <div className="sidebar">
            <h2>文档管理</h2>
          </div>
          <div className="main-area">
            <div className="tab-bar"></div>
            <div className="editor-area"></div>
          </div>
        </div>
        <div className="status-bar">
          <span>就绪</span>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;