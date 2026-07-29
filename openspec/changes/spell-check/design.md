# Design: Spell Check

## Implementation
使用 CodeMirror 的装饰器(Decoration)功能，标记拼写错误。

### 库
- `npm: nspell` — 英文拼写检查
- 中文：使用词库检测

### 组件
在 MarkdownEditor 中添加拼写检查扩展。

## Files
- `src/components/editor/MarkdownEditor.tsx` — 添加装饰器
- `src/utils/spell-check.ts` — 拼写检查逻辑