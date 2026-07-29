import { describe, it, expect, beforeEach } from 'vitest';
import { useUIStore } from '../../store/uiStore';

beforeEach(() => {
  useUIStore.setState({
    sidebarOpen: true,
    theme: 'light',
    editorMode: 'split',
    splitRatio: 0.5,
  });
});

describe('uiStore', () => {
  it('should toggle sidebar', () => {
    useUIStore.getState().toggleSidebar();
    expect(useUIStore.getState().sidebarOpen).toBe(false);
    useUIStore.getState().toggleSidebar();
    expect(useUIStore.getState().sidebarOpen).toBe(true);
  });

  it('should set theme', () => {
    useUIStore.getState().setTheme('dark');
    expect(useUIStore.getState().theme).toBe('dark');
  });

  it('should set editor mode', () => {
    useUIStore.getState().setEditorMode('wysiwyg');
    expect(useUIStore.getState().editorMode).toBe('wysiwyg');
  });

  it('should set split ratio', () => {
    useUIStore.getState().setSplitRatio(0.3);
    expect(useUIStore.getState().splitRatio).toBe(0.3);
  });
});