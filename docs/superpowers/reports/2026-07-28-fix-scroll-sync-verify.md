# Fix Scroll Sync - 验证报告

- Change: fix-scroll-sync
- Date: 2026-07-28

## 问题
分栏模式下源码和预览的滚动条不同步，源码侧没有滚动条

## 根因
编辑器容器使用 flex: 1 但没有明确高度，导致 CodeMirror 的 height: 100% 无效

## 修复
在 EditorArea.tsx 中添加 `height: 0, minHeight: 0` 到 flex 容器，使其能正确计算高度

## 验证
- 测试：86 passed
- 构建：success