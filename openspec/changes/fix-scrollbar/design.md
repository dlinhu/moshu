# Design: Fix Scrollbar

## Fix

检查并修改以下文件的 CSS：
- `src/components/editor/EditorArea.tsx` — 编辑器容器
- `src/components/preview/MarkdownPreview.tsx` — 预览容器

添加：
```css
overflow-y: auto;
height: 100%;
```