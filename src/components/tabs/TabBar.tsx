import { useDocStore } from '../../store/docStore';
import { useUIStore } from '../../store/uiStore';
import type { EditorMode } from '../../types';

const MODES: { value: EditorMode; label: string }[] = [
  { value: 'split', label: '分栏' },
  { value: 'edit-only', label: '编辑' },
  { value: 'preview-only', label: '预览' },
];

export function TabBar() {
  const tabs = useDocStore((s) => s.tabs);
  const activeTabId = useDocStore((s) => s.activeTabId);
  const documents = useDocStore((s) => s.documents);
  const setActiveTab = useDocStore((s) => s.setActiveTab);
  const closeTab = useDocStore((s) => s.closeTab);
  const editorMode = useUIStore((s) => s.editorMode);
  const setEditorMode = useUIStore((s) => s.setEditorMode);

  return (
    <div
      style={{
        display: 'flex',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        height: '36px',
        alignItems: 'stretch',
      }}
    >
      <div style={{ display: 'flex', flex: 1, overflow: 'auto' }}>
        {tabs.map((tab) => {
          const doc = documents.find((d) => d.id === tab.documentId);
          const isActive = tab.documentId === activeTabId;
          return (
            <div
              key={tab.documentId}
              onClick={() => setActiveTab(tab.documentId)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
                fontSize: '13px',
                cursor: 'pointer',
                background: isActive ? 'var(--bg-tab-active)' : 'var(--bg-tab)',
                borderRight: '1px solid var(--border-color)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                whiteSpace: 'nowrap',
                gap: '6px',
                userSelect: 'none',
              }}
            >
              <span>{tab.isDirty ? '● ' : ''}{doc?.title || '未命名'}</span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.documentId);
                }}
                style={{
                  fontSize: '14px',
                  lineHeight: '1',
                  padding: '0 2px',
                  borderRadius: '3px',
                }}
                title="关闭"
              >
                ×
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', borderLeft: '1px solid var(--border-color)' }}>
        {MODES.map((mode) => (
          <button
            key={mode.value}
            onClick={() => setEditorMode(mode.value)}
            style={{
              padding: '0 10px',
              fontSize: '12px',
              background: editorMode === mode.value ? 'var(--bg-tab-active)' : 'transparent',
              border: 'none',
              borderRight: '1px solid var(--border-color)',
              color: editorMode === mode.value ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  );
}