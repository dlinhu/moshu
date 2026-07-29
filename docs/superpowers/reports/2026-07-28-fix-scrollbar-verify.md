# Fix Scrollbar - 验证报告

- Change: fix-scrollbar
- Date: 2026-07-28

## 问题
打开 md 文件后没有下拉滚动条

## 根因
Layout.tsx 中内容区容器设置了 `overflow: 'hidden'`，阻止了内容滚动

## 修复
将 `src/components/layout/Layout.tsx` 第 28 行从 `overflow: 'hidden'` 改为 `overflow: 'auto'`

## 验证
- 测试：86 passed
- 构建：success