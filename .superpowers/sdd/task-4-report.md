# Task 4 实现报告

## 任务概述
实现 Markdown 编辑预览器的工具函数，包括 diff 计算、文件导入和导出功能。

## 实现文件

### 1. src/utils/diff.ts
- `computeDiff(oldText: string, newText: string): DiffLine[]`
- 使用 jsdiff 库的 `diffLines` 函数计算文本差异
- 返回 `DiffLine` 类型数组，包含 `type`、`content` 和 `lineNumber` 信息
- 支持三种状态：`added`、`removed`、`unchanged`

### 2. src/utils/export.ts
- `exportMarkdown(content: string, filename: string): void`
  - 导出为 .md 文件，自动添加扩展名
- `exportHTML(content: string, filename: string): void`
  - 导出为完整 HTML 文档，包含内联样式
- `exportPDF(): void`
  - 调用 `window.print()` 触发浏览器打印

### 3. src/utils/import.ts
- `importMarkdownFiles(): Promise<Array<{ name: string; content: string }>>`
  - 优先使用 File System Access API
  - 降级使用传统 `<input type="file">` 元素
- `setupDragImport(element, onImport)`
  - 设置拖拽导入事件监听
  - 返回清理函数用于移除监听器

## 测试文件

### src/test/utils/diff.test.ts
- 4 个测试用例
- 覆盖：添加行、删除行、空输入、多行变更

### src/test/utils/export.test.ts
- 8 个测试用例
- 覆盖：MD 导出、HTML 导出、PDF 打印、文件扩展名处理

### src/test/utils/import.test.ts
- 8 个测试用例
- 覆盖：File System API 使用、选项验证、多文件处理、拖拽事件

## 测试结果

```
Test Files  9 passed (9)
Tests       65 passed (65)
```

新增测试：
- `src/test/utils/diff.test.ts`: 4 tests
- `src/test/utils/export.test.ts`: 8 tests
- `src/test/utils/import.test.ts`: 8 tests

**新增测试：20 个**

## TDD 流程执行

严格遵循 RED-GREEN-REFACTOR 循环：

1. **diff.ts**
   - RED: 编写测试，运行失败（文件不存在）
   - GREEN: 实现代码，测试通过

2. **export.ts**
   - RED: 编写测试，运行失败（文件不存在）
   - GREEN: 实现代码，测试通过
   - 测试中处理了 jsdom 环境的 URL API mock

3. **import.ts**
   - RED: 编写测试，运行失败（文件不存在）
   - GREEN: 实现代码，测试通过
   - 简化了 File API 相关测试，专注于可测试的核心逻辑

## 技术要点

1. **TypeScript 类型安全**
   - File System Access API 使用类型断言处理 window 扩展
   - 定义 `DiffLine` 类型确保类型安全

2. **浏览器兼容性**
   - importMarkdownFiles 提供降级方案
   - 导出功能使用标准 Blob API

3. **测试策略**
   - URL API 使用 `vi.stubGlobal` mock
   - DOM 事件使用 spy 捕获处理器并验证调用

## Git 提交

```
1793427 feat: add diff computation, import, and export utility functions
```

## 状态

STATUS: DONE
COMMITS: 1793427
FILES: 6 files changed, 510 insertions(+)
TEST_SUMMARY: 65 tests passed (20 new tests for Task 4)