import { create } from 'zustand';
import type { Document, Folder, Tab } from '../types';

interface DocState {
  documents: Document[];
  folders: Folder[];
  tabs: Tab[];
  activeTabId: string | null;
  isLoading: boolean;

  setDocuments: (docs: Document[]) => void;
  addDocument: (doc: Document) => void;
  updateDocument: (id: string, changes: Partial<Document>) => void;
  removeDocument: (id: string) => void;

  setFolders: (folders: Folder[]) => void;
  addFolder: (folder: Folder) => void;
  updateFolder: (id: string, changes: Partial<Folder>) => void;
  removeFolder: (id: string) => void;

  openTab: (docId: string) => void;
  closeTab: (docId: string) => void;
  setActiveTab: (docId: string) => void;
  markTabDirty: (docId: string, dirty: boolean) => void;
}

export const useDocStore = create<DocState>((set, get) => ({
  documents: [],
  folders: [],
  tabs: [],
  activeTabId: null,
  isLoading: false,

  setDocuments: (docs) => set({ documents: docs }),

  addDocument: (doc) =>
    set((state) => ({ documents: [...state.documents, doc] })),

  updateDocument: (id, changes) =>
    set((state) => ({
      documents: state.documents.map((d) =>
        d.id === id ? { ...d, ...changes, updatedAt: Date.now() } : d
      ),
    })),

  removeDocument: (id) =>
    set((state) => ({
      documents: state.documents.filter((d) => d.id !== id),
      tabs: state.tabs.filter((t) => t.documentId !== id),
      activeTabId:
        state.activeTabId === id
          ? state.tabs.find((t) => t.documentId !== id)?.documentId ?? null
          : state.activeTabId,
    })),

  setFolders: (folders) => set({ folders }),

  addFolder: (folder) =>
    set((state) => ({ folders: [...state.folders, folder] })),

  updateFolder: (id, changes) =>
    set((state) => ({
      folders: state.folders.map((f) =>
        f.id === id ? { ...f, ...changes } : f
      ),
    })),

  removeFolder: (id) =>
    set((state) => ({
      folders: state.folders.filter((f) => f.id !== id),
      documents: state.documents.map((d) =>
        d.folderId === id ? { ...d, folderId: null } : d
      ),
    })),

  openTab: (docId) => {
    const { tabs } = get();
    if (tabs.some((t) => t.documentId === docId)) {
      set({ activeTabId: docId });
      return;
    }
    set({
      tabs: [...tabs, { documentId: docId, isDirty: false }],
      activeTabId: docId,
    });
  },

  closeTab: (docId) => {
    set((state) => {
      const newTabs = state.tabs.filter((t) => t.documentId !== docId);
      let newActive = state.activeTabId;
      if (state.activeTabId === docId) {
        newActive = newTabs.length > 0 ? newTabs[newTabs.length - 1].documentId : null;
      }
      return { tabs: newTabs, activeTabId: newActive };
    });
  },

  setActiveTab: (docId) => set({ activeTabId: docId }),

  markTabDirty: (docId, dirty) =>
    set((state) => ({
      tabs: state.tabs.map((t) =>
        t.documentId === docId ? { ...t, isDirty: dirty } : t
      ),
    })),
}));