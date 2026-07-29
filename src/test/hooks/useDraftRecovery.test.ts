import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useDraftRecovery } from '../../hooks/useDraftRecovery';
import { initDB, createDocument, getDB, resetDB } from '../../db';

describe('useDraftRecovery', () => {
  beforeEach(async () => {
    // Reset and reinitialize database
    resetDB();
    await initDB();

    // Clear all documents
    const db = getDB();
    const tx = db.transaction('documents', 'readwrite');
    await tx.objectStore('documents').clear();
    await tx.done;
  });

  it('should return empty drafts list when no drafts exist', async () => {
    const { result } = renderHook(() => useDraftRecovery());

    // Wait for effect to run
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(result.current.drafts).toHaveLength(0);
  });

  it('should detect draft documents on mount', async () => {
    // Create a draft document
    await createDocument({
      id: 'draft-1',
      title: 'Draft Doc',
      content: 'Draft content',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: true,
      sortOrder: 0,
    });

    // Create a regular document
    await createDocument({
      id: 'doc-1',
      title: 'Regular Doc',
      content: 'Content',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    });

    const { result } = renderHook(() => useDraftRecovery());

    // Wait for effect to run
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(result.current.drafts).toHaveLength(1);
    expect(result.current.drafts[0].title).toBe('Draft Doc');
  });

  it('should provide clearDrafts function', async () => {
    await createDocument({
      id: 'draft-3',
      title: 'Draft',
      content: 'Content',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: true,
      sortOrder: 0,
    });

    const { result } = renderHook(() => useDraftRecovery());

    await waitFor(() => {
      expect(result.current.drafts).toHaveLength(1);
    });

    // Clear drafts
    result.current.clearDrafts();

    await waitFor(() => {
      expect(result.current.drafts).toHaveLength(0);
    });
  });
});