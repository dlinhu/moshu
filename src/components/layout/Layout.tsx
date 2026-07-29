import { Sidebar } from '../sidebar/Sidebar';
import { EditorArea } from '../editor/EditorArea';
import { TabBar } from '../tabs/TabBar';
import { StatusBar } from './StatusBar';
import { useUIStore } from '../../store/uiStore';
import { MarkdownPreview } from '../preview/MarkdownPreview';
import { useDocStore } from '../../store/docStore';

export function Layout() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const readingMode = useUIStore((s) => s.readingMode);
  const documents = useDocStore((s) => s.documents);
  const activeTabId = useDocStore((s) => s.activeTabId);

  const activeDoc = documents.find((d) => d.id === activeTabId);

  // 阅读模式：只显示预览区
  if (readingMode) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            padding: '2rem',
            maxWidth: '900px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {activeDoc ? (
            <MarkdownPreview content={activeDoc.content} />
          ) : (
            <div
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              选择一个文档开始阅读
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 30px)',
        overflow: 'hidden',
        marginTop: '30px',
      }}
    >
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {sidebarOpen && <Sidebar />}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
          }}
        >
          <TabBar />
          <EditorArea />
        </div>
      </div>
      <StatusBar />
    </div>
  );
}