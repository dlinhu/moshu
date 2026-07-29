import { Sidebar } from '../sidebar/Sidebar';
import { EditorArea } from '../editor/EditorArea';
import { TabBar } from '../tabs/TabBar';
import { StatusBar } from './StatusBar';
import { useUIStore } from '../../store/uiStore';

export function Layout() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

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
            overflow: 'hidden',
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