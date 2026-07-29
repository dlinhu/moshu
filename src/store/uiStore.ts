import { create } from 'zustand';
import type { EditorMode, Theme } from '../types';

interface UIState {
  sidebarOpen: boolean;
  theme: Theme;
  editorMode: EditorMode;
  splitRatio: number;

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: Theme) => void;
  setEditorMode: (mode: EditorMode) => void;
  setSplitRatio: (ratio: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  theme: 'light',
  editorMode: 'split',
  splitRatio: 0.5,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setTheme: (theme) => set({ theme }),
  setEditorMode: (mode) => set({ editorMode: mode }),
  setSplitRatio: (ratio) => set({ splitRatio: ratio }),
}));