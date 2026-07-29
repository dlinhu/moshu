import { create } from 'zustand';
import type { EditorMode, Theme } from '../types';

interface UIState {
  sidebarOpen: boolean;
  theme: Theme;
  editorMode: EditorMode;
  splitRatio: number;
  readingMode: boolean; // 阅读模式

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: Theme) => void;
  setEditorMode: (mode: EditorMode) => void;
  setSplitRatio: (ratio: number) => void;
  toggleReadingMode: () => void;
  setReadingMode: (mode: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  theme: 'light',
  editorMode: 'split',
  splitRatio: 0.5,
  readingMode: false,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setTheme: (theme) => set({ theme }),
  setEditorMode: (mode) => set({ editorMode: mode }),
  setSplitRatio: (ratio) => set({ splitRatio: ratio }),
  toggleReadingMode: () => set((s) => ({ readingMode: !s.readingMode })),
  setReadingMode: (mode) => set({ readingMode: mode }),
}));