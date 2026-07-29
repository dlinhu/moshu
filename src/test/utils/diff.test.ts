import { describe, it, expect } from 'vitest';
import { computeDiff } from '../../utils/diff';

describe('computeDiff', () => {
  it('should detect added lines', () => {
    const result = computeDiff('line1\n', 'line1\nline2\n');
    expect(result).toHaveLength(2);
    expect(result[0].type).toBe('unchanged');
    expect(result[1].type).toBe('added');
    expect(result[1].content).toBe('line2');
  });

  it('should detect removed lines', () => {
    const result = computeDiff('line1\nline2\n', 'line1\n');
    const removed = result.filter((r) => r.type === 'removed');
    expect(removed).toHaveLength(1);
    expect(removed[0].content).toBe('line2');
  });

  it('should handle empty input', () => {
    const result = computeDiff('', '');
    expect(result).toHaveLength(0);
  });

  it('should handle multiline changes', () => {
    const oldText = '# Title\n\ncontent\n';
    const newText = '# Title\n\nupdated content\nmore\n';
    const result = computeDiff(oldText, newText);
    const added = result.filter((r) => r.type === 'added');
    const removed = result.filter((r) => r.type === 'removed');
    expect(added).toHaveLength(2); // "updated content" + "more"
    expect(removed).toHaveLength(1); // "content"
  });
});