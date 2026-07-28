# Brainstorm Summary

- Change: markdown-editor
- Date: 2026-07-28

## 确认的技术方案

### 技术栈
- React 18 + TypeScript + Vite
- 编辑器：CodeMirror 6 (@uiw/react-codemirror)
- 渲染：react-markdown + remark-gfm + rehype-katex
- 图表：Mermaid (客户端 SVG 渲染)
- 状态管理：Zustand（docStore / uiStore / diffStore 三模块拆分）
- 存储：IndexedDB + idb wrapper（documents / folders / versions / settings 四表）
- Diff：diff 库（jsdiff），支持双栏对比 + Git 统一视图

### 布局与交互
- 三栏 VS Code 风格：左侧文件树 + 顶部标签页 + 主编辑区
- 三种模式通过顶部 Tab 切换为主、快捷键辅助
- CSS 变量主题系统，CodeMirror 主题同步切换
- Zustand persist 中间件 + 3s 防抖自动保存

### 导入导出
- 导入：File System Access API + Drag & Drop
- 导出 .md：Blob 下载
- 导出 HTML：渲染 DOM → 完整内联 HTML → Blob
- 导出 PDF：window.print() + @media print，降级 html2canvas + jsPDF

### 测试策略
- 单元测试：Vitest (hooks, store, utils)
- 组件测试：Vitest + @testing-library/react
- E2E：Playwright (创建→编辑→保存→导出→对比 核心流程)

## 关键取舍与风险

| 风险 | 缓解 |
|------|------|
| WYSIWYG 光标同步复杂 | 分栏模式优先实现，WYSIWYG 第二阶段 |
| 大文档 Mermaid 渲染卡顿 | Web Worker 隔离渲染 |
| PDF 中文排版精度 | 优先浏览器打印 API，jsPDF 降级 |
| IndexedDB 浏览器配额 | 启动检测，超限提示 |

## 测试策略

覆盖三层：Vitest 单元测试 → Testing Library 组件测试 → Playwright E2E 核心流程验证。

## Spec Patch

无（本次为新项目，无已有 spec 需要修改）
