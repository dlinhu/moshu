# Design: Fix Scroll Sync

## Fix

### 1. 编辑器滚动条

CodeMirror 需要明确的高度才能显示滚动条。当前容器使用 `flex: 1`，需要设置 `height: 100%`。

修改 `EditorArea.tsx` 中编辑器容器样式：
```tsx
<div style={{ flex: 1, height: '100%', overflow: 'hidden' }}>
  <MarkdownEditor ... />
</div>
```

同时确保 MarkdownEditor 组件的 CodeMirror 有正确高度：
```tsx
style={{ height: '100%' }}
```

### 2. 滚动同步（可选增强）

实现简单的滚动比例同步：
- 编辑器滚动 → 计算 scrollRatio → 同步预览区 scrollTop

这需要：
- 监听 CodeMirror 的 scroll 事件
- 获取预览区 DOM 元素
- 计算并同步滚动位置