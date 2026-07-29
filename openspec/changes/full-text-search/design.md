# Design: Full Text Search

## Implementation
创建搜索面板组件，遍历 IndexedDB 中所有文档进行搜索。

### 组件
- `SearchPanel.tsx` — 搜索面板（浮动）
- 搜索逻辑：遍历 documents，匹配关键词

### 快捷键
- `Ctrl+Shift+F` — 打开/关闭搜索面板
- `Escape` — 关闭面板

## Files
- `src/components/search/SearchPanel.tsx`
- `src/hooks/useKeyboardShortcuts.ts` — 添加快捷键