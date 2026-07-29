import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App 骨架', () => {
  it('应该渲染应用根元素', () => {
    render(<App />);
    const appElement = document.querySelector('.app');
    expect(appElement).toBeInTheDocument();
  });

  it('应该默认使用浅色主题', () => {
    render(<App />);
    const appElement = document.querySelector('.app');
    expect(appElement).toHaveAttribute('data-theme', 'light');
  });

  it('应该渲染侧边栏', () => {
    render(<App />);
    const sidebar = document.querySelector('.sidebar');
    expect(sidebar).toBeInTheDocument();
  });

  it('应该在侧边栏中显示"文档管理"标题', () => {
    render(<App />);
    expect(screen.getByText('文档管理')).toBeInTheDocument();
  });

  it('应该渲染主内容区', () => {
    render(<App />);
    const mainArea = document.querySelector('.main-area');
    expect(mainArea).toBeInTheDocument();
  });

  it('应该渲染状态栏', () => {
    render(<App />);
    const statusBar = document.querySelector('.status-bar');
    expect(statusBar).toBeInTheDocument();
  });

  it('应该在状态栏中显示"就绪"', () => {
    render(<App />);
    expect(screen.getByText('就绪')).toBeInTheDocument();
  });

  it('应该包含标签栏', () => {
    render(<App />);
    const tabBar = document.querySelector('.tab-bar');
    expect(tabBar).toBeInTheDocument();
  });

  it('应该包含编辑器区域', () => {
    render(<App />);
    const editorArea = document.querySelector('.editor-area');
    expect(editorArea).toBeInTheDocument();
  });

  it('应该渲染 app-layout 容器', () => {
    render(<App />);
    const layout = document.querySelector('.app-layout');
    expect(layout).toBeInTheDocument();
  });
});
