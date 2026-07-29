import { useCallback, useRef } from 'react';

interface ResizeHandleProps {
  onResize: (ratio: number) => void;
}

export function ResizeHandle({ onResize }: ResizeHandleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;

      const handleMouseMove = (e: MouseEvent) => {
        const container = containerRef.current?.parentElement;
        if (!container) return;
        const containerWidth = container.getBoundingClientRect().width;
        const dx = e.clientX - startX;
        const newRatio = Math.min(0.8, Math.max(0.2, 0.5 + dx / containerWidth));
        onResize(newRatio);
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [onResize]
  );

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      style={{
        width: '4px',
        cursor: 'col-resize',
        background: 'var(--border-color)',
        flexShrink: 0,
        transition: 'background 0.2s',
      }}
      onMouseEnter={(e) => {
        (e.target as HTMLElement).style.background = 'var(--accent-color)';
      }}
      onMouseLeave={(e) => {
        (e.target as HTMLElement).style.background = 'var(--border-color)';
      }}
    />
  );
}