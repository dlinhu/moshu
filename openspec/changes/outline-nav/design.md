# Design: Outline Navigation

## Implementation
侧边栏新增标签页切换（文件/大纲），解析 Markdown 标题生成树形结构。

### 组件
- `OutlineView.tsx` — 大纲视图组件
- 使用正则 `/^#{1,6}\s+.+$/gm` 解析标题

### 跳转
通过 CodeMirror 的 `view.dispatch(scrollIntoView)` 跳转到指定行。

## Files
- `src/components/outline/OutlineView.tsx`
- `src/components/sidebar/Sidebar.tsx` — 添加标签页切换