import { useMemo } from 'react';
import { computeDiff } from '../../utils/diff';

interface DiffVisualModeProps {
  oldText: string;
  newText: string;
}

export function DiffVisualMode({ oldText, newText }: DiffVisualModeProps) {
  const leftLines = oldText.split('\n');
  const rightLines = newText.split('\n');
  const diff = useMemo(() => computeDiff(oldText, newText), [oldText, newText]);

  const oldOnly = diff.filter((l) => l.type === 'removed');
  const newOnly = diff.filter((l) => l.type === 'added');

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'auto' }}>
      <div style={{ flex: 1, borderRight: '1px solid var(--border-color)', overflow: 'auto' }}>
        <div style={{ padding: '4px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)' }}>
          旧版本
        </div>
        {diff.map((line, i) => (
          <div
            key={`old-${i}`}
            style={{
              padding: '0 8px',
              fontFamily: 'Consolas, "Courier New", monospace',
              fontSize: '13px',
              lineHeight: '1.6',
              whiteSpace: 'pre',
              background: line.type === 'removed' ? 'rgba(204,0,0,0.15)' : 'transparent',
              color: line.type === 'removed' ? 'var(--danger-color)' : 'var(--text-primary)',
              visibility: line.type === 'added' ? 'hidden' : 'visible',
            }}
          >
            {line.type === 'removed' && '  '}{line.content || ' '}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '4px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)' }}>
          新版本
        </div>
        {diff.map((line, i) => (
          <div
            key={`new-${i}`}
            style={{
              padding: '0 8px',
              fontFamily: 'Consolas, "Courier New", monospace',
              fontSize: '13px',
              lineHeight: '1.6',
              whiteSpace: 'pre',
              background: line.type === 'added' ? 'rgba(0,136,0,0.15)' : 'transparent',
              color: line.type === 'added' ? 'var(--success-color)' : 'var(--text-primary)',
              visibility: line.type === 'removed' ? 'hidden' : 'visible',
            }}
          >
            {line.type === 'added' && '  '}{line.content || ' '}
          </div>
        ))}
      </div>
    </div>
  );
}