import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { DiffTextMode } from '../../src/components/diff/DiffTextMode';

describe('DiffTextMode', () => {
  it('should render diff lines', () => {
    const { container } = render(
      <DiffTextMode oldText="hello\nworld" newText="hello\nupdated" />
    );
    // 应该显示至少 2 行
    const lines = container.querySelectorAll('div > div');
    expect(lines.length).toBeGreaterThanOrEqual(2);
  });

  it('should render empty state', () => {
    const { container } = render(
      <DiffTextMode oldText="" newText="" />
    );
    expect(container).toBeTruthy();
  });
});