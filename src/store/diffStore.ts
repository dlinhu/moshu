import { create } from 'zustand';
import type { DiffMode } from '../types';

interface DiffState {
  sourceDocumentId: string | null;
  targetDocumentId: string | null;
  sourceContent: string;
  targetContent: string;
  diffMode: DiffMode;
  isOpen: boolean;

  setSourceDocument: (id: string, content: string) => void;
  setTargetDocument: (id: string, content: string) => void;
  setSourceContent: (content: string) => void;
  setTargetContent: (content: string) => void;
  setDiffMode: (mode: DiffMode) => void;
  openDiff: () => void;
  closeDiff: () => void;
  reset: () => void;
}

export const useDiffStore = create<DiffState>((set) => ({
  sourceDocumentId: null,
  targetDocumentId: null,
  sourceContent: '',
  targetContent: '',
  diffMode: 'unified',
  isOpen: false,

  setSourceDocument: (id, content) =>
    set({ sourceDocumentId: id, sourceContent: content }),
  setTargetDocument: (id, content) =>
    set({ targetDocumentId: id, targetContent: content }),
  setSourceContent: (content) => set({ sourceContent: content }),
  setTargetContent: (content) => set({ targetContent: content }),
  setDiffMode: (mode) => set({ diffMode: mode }),
  openDiff: () => set({ isOpen: true }),
  closeDiff: () => set({ isOpen: false }),
  reset: () =>
    set({
      sourceDocumentId: null,
      targetDocumentId: null,
      sourceContent: '',
      targetContent: '',
      diffMode: 'unified',
      isOpen: false,
    }),
}));