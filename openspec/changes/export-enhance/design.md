# Design: Export Enhancement

## Implementation

### Word 导出
使用 `docx` 库生成 Word 文档。

### PNG 导出
使用 `html-to-image` 库将预览区截图。

## Files
- `src/utils/export.ts` — 扩展导出函数
- `src/components/dialogs/ExportDialog.tsx` — 添加新选项