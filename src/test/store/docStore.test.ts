import { describe, it, expect, beforeEach } from 'vitest';
import { useDocStore } from '../../store/docStore';

// Zustand store 测试: 直接调用 getState/setState
beforeEach(() => {
  useDocStore.setState({
    documents: [],
    folders: [],
    tabs: [],
    activeTabId: null,
    isLoading: false,
  });
});

describe('docStore', () => {
  it('should set documents', () => {
    const doc = {
      id: '1', title: 'Test', content: '# Hi', folderId: null,
      createdAt: 1, updatedAt: 1, isDraft: false, sortOrder: 0,
    };
    useDocStore.getState().setDocuments([doc]);
    expect(useDocStore.getState().documents).toHaveLength(1);
  });

  it('should add a document', () => {
    useDocStore.getState().addDocument({
      id: '1', title: 'Test', content: '', folderId: null,
      createdAt: 1, updatedAt: 1, isDraft: false, sortOrder: 0,
    });
    expect(useDocStore.getState().documents).toHaveLength(1);
  });

  it('should update a document', () => {
    useDocStore.setState({
      documents: [{
        id: '1', title: 'Old', content: '', folderId: null,
        createdAt: 1, updatedAt: 1, isDraft: false, sortOrder: 0,
      }],
    });
    useDocStore.getState().updateDocument('1', { title: 'New' });
    expect(useDocStore.getState().documents[0].title).toBe('New');
  });

  it('should remove a document', () => {
    useDocStore.setState({
      documents: [{
        id: '1', title: 'Test', content: '', folderId: null,
        createdAt: 1, updatedAt: 1, isDraft: false, sortOrder: 0,
      }],
    });
    useDocStore.getState().removeDocument('1');
    expect(useDocStore.getState().documents).toHaveLength(0);
  });

  it('should manage folders', () => {
    useDocStore.getState().addFolder({
      id: 'f1', name: 'Docs', parentId: null, sortOrder: 0,
    });
    expect(useDocStore.getState().folders).toHaveLength(1);
    useDocStore.getState().removeFolder('f1');
    expect(useDocStore.getState().folders).toHaveLength(0);
  });

  it('should manage tabs', () => {
    useDocStore.getState().openTab('doc-1');
    expect(useDocStore.getState().tabs).toHaveLength(1);
    expect(useDocStore.getState().activeTabId).toBe('doc-1');

    useDocStore.getState().openTab('doc-1'); // 重复打开不应重复
    expect(useDocStore.getState().tabs).toHaveLength(1);

    useDocStore.getState().closeTab('doc-1');
    expect(useDocStore.getState().tabs).toHaveLength(0);
    expect(useDocStore.getState().activeTabId).toBeNull();
  });

  it('should switch active tab', () => {
    useDocStore.getState().openTab('doc-1');
    useDocStore.getState().openTab('doc-2');
    expect(useDocStore.getState().tabs).toHaveLength(2);
    useDocStore.getState().setActiveTab('doc-1');
    expect(useDocStore.getState().activeTabId).toBe('doc-1');
  });

  it('should mark tab dirty', () => {
    useDocStore.getState().openTab('doc-1');
    useDocStore.getState().markTabDirty('doc-1', true);
    expect(useDocStore.getState().tabs[0].isDirty).toBe(true);
    useDocStore.getState().markTabDirty('doc-1', false);
    expect(useDocStore.getState().tabs[0].isDirty).toBe(false);
  });
});