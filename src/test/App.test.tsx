import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import { vi } from 'vitest';

// Mock the db module
vi.mock('../db', () => ({
  initDB: vi.fn().mockResolvedValue(undefined),
  getAllDocuments: vi.fn().mockResolvedValue([]),
  getAllFolders: vi.fn().mockResolvedValue([]),
}));

// Mock the uiStore
vi.mock('../store/uiStore', () => ({
  useUIStore: vi.fn((selector) => {
    const state = { theme: 'light', sidebarOpen: true, editorMode: 'split', splitRatio: 0.5 };
    return selector ? selector(state) : state;
  }),
}));

// Mock the docStore
vi.mock('../store/docStore', () => ({
  useDocStore: vi.fn((selector) => {
    const state = { documents: [], folders: [], tabs: [], activeTabId: null };
    return selector ? selector(state) : state;
  }),
}));

describe('App', () => {
  it('应该显示初始化消息', () => {
    render(<App />);
    expect(screen.getByText('正在初始化...')).toBeTruthy();
  });

  it('初始化后应该渲染 Layout 组件', async () => {
    render(<App />);
    // 等待数据库初始化完成
    await waitFor(() => {
      // 检查状态栏是否存在（Layout 的一部分）
      expect(screen.getByText('0 个文档')).toBeTruthy();
    });
  });

  it('初始化后应该渲染侧边栏', async () => {
    render(<App />);
    await waitFor(() => {
      // 检查侧边栏中的 "文件" 标题（在侧边栏标题栏中）
      expect(screen.getByTitle('新建文档')).toBeTruthy();
    });
  });

  it('初始化后应该渲染状态栏', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('0 个文档')).toBeTruthy();
      expect(screen.getByText('0 个标签页')).toBeTruthy();
    });
  });
});
