import { useDiffStore } from '../../store/diffStore';
import { DiffTextMode } from './DiffTextMode';
import { DiffVisualMode } from './DiffVisualMode';

export function DiffView() {
  const isOpen = useDiffStore((s) => s.isOpen);
  const diffMode = useDiffStore((s) => s.diffMode);
  const sourceContent = useDiffStore((s) => s.sourceContent);
  const targetContent = useDiffStore((s) => s.targetContent);
  const setDiffMode = useDiffStore((s) => s.setDiffMode);
  const closeDiff = useDiffStore((s) => s.closeDiff);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 900,
        background: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '8px 12px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
          gap: '12px',
        }}
      >
        <span style={{ fontWeight: 600, fontSize: '14px' }}>文档对比</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => setDiffMode('text')}
            style={{
              padding: '4px 10px',
              background: diffMode === 'text' ? 'var(--accent-color)' : 'transparent',
              color: diffMode === 'text' ? '#fff' : 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            Git 视图
          </button>
          <button
            onClick={() => setDiffMode('visual')}
            style={{
              padding: '4px 10px',
              background: diffMode === 'visual' ? 'var(--accent-color)' : 'transparent',
              color: diffMode === 'visual' ? '#fff' : 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            双栏视图
          </button>
        </div>
        <span style={{ flex: 1 }} />
        <button
          onClick={closeDiff}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-primary)', fontSize: '18px',
          }}
        >
          ✕
        </button>
      </div>
      {diffMode === 'text' ? (
        <DiffTextMode oldText={sourceContent} newText={targetContent} />
      ) : (
        <DiffVisualMode oldText={sourceContent} newText={targetContent} />
      )}
    </div>
  );
}