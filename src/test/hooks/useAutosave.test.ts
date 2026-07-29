import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAutosave } from '../../hooks/useAutosave';
import { useDocStore } from '../../store/docStore';
import { initDB, createDocument, getDocument, resetDB } from '../../db';

describe('useAutosave', () => {
  beforeEach(async () => {
    resetDB();
    await initDB();
    useDocStore.setState({
      documents: [],
      folders: [],
      tabs: [],
      activeTabId: null,
      isLoading: false,
    });
  });

  it('should autosave after debounce period', async () => {
    const doc = {
      id: 'test-doc-1',
      title: 'Test',
      content: 'Initial',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };

    await createDocument(doc);
    useDocStore.getState().setDocuments([doc]);
    useDocStore.getState().openTab(doc.id);

    renderHook(() => useAutosave());

    // Update content
    act(() => {
      useDocStore.getState().setDocuments([{ ...doc, content: 'Updated' }]);
    });

    // Wait for debounce (3s + some buffer)
    await new Promise(resolve => setTimeout(resolve, 3500));

    const savedDoc = await getDocument(doc.id);
    expect(savedDoc?.content).toBe('Updated');
  }, 10000);

  it('should clear dirty flag after save', async () => {
    const doc = {
      id: 'test-doc-2',
      title: 'Test',
      content: 'Content',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };

    await createDocument(doc);
    useDocStore.getState().setDocuments([doc]);
    useDocStore.getState().openTab(doc.id);
    useDocStore.getState().markTabDirty(doc.id, true);

    renderHook(() => useAutosave());

    act(() => {
      useDocStore.getState().setDocuments([{ ...doc, content: 'New' }]);
    });

    await new Promise(resolve => setTimeout(resolve, 3500));

    const tab = useDocStore.getState().tabs.find(t => t.documentId === doc.id);
    expect(tab?.isDirty).toBe(false);
  }, 10000);
});