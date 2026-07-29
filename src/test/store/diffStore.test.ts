import { describe, it, expect, beforeEach } from 'vitest';
import { useDiffStore } from '../../store/diffStore';

beforeEach(() => {
  useDiffStore.getState().reset();
});

describe('diffStore', () => {
  it('should set source and target documents', () => {
    useDiffStore.getState().setSourceDocument('doc-1', 'old content');
    useDiffStore.getState().setTargetDocument('doc-2', 'new content');
    expect(useDiffStore.getState().sourceDocumentId).toBe('doc-1');
    expect(useDiffStore.getState().targetContent).toBe('new content');
  });

  it('should switch diff mode', () => {
    useDiffStore.getState().setDiffMode('visual');
    expect(useDiffStore.getState().diffMode).toBe('visual');
  });

  it('should open and close diff view', () => {
    useDiffStore.getState().openDiff();
    expect(useDiffStore.getState().isOpen).toBe(true);
    useDiffStore.getState().closeDiff();
    expect(useDiffStore.getState().isOpen).toBe(false);
  });
});