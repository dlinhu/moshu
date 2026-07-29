import { useMemo } from 'react';
import { computeDiff } from '../../utils/diff';
import type { DiffLine } from '../../utils/diff';

interface DiffTextModeProps {
  oldText: string;
  newText: string;
}

export function DiffTextMode({ oldText, newText }: DiffTextModeProps) {
  const diffLines: DiffLine[] = useMemo(
    () => computeDiff(oldText, newText),
    [oldText, newText]
  );

  return (
    <div
      style={{
        fontFamily: 'Consolas, "Courier New", monospace',
        fontSize: '13px',
        lineHeight: '1.6',
        overflow: 'auto',
        flex: 1,
        padding: '8px 0',
      }}
    >
      {diffLines.map((line, i) => (
        <div
          key={i}
          style={{
            padding: '0 8px',
            whiteSpace: 'pre',
            background:
              line.type === 'added'
                ? 'rgba(0, 136, 0, 0.15)'
                : line.type === 'removed'
                  ? 'rgba(204, 0, 0, 0.15)'
                  : 'transparent',
            color:
              line.type === 'added'
                ? 'var(--success-color)'
                : line.type === 'removed'
                  ? 'var(--danger-color)'
                  : 'var(--text-primary)',
          }}
        >
          <span style={{ width: '20px', display: 'inline-block', color: 'var(--text-secondary)', userSelect: 'none' }}>
            {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
          </span>
          {line.content}
        </div>
      ))}
    </div>
  );
}