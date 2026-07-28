## Context

本项目为全新的纯前端 Markdown 编辑预览器，无存量代码、无后端依赖。定位为 Web 优先的通用文档编辑器，后期可通过 Tauri 打包为桌面应用。技术选型需兼顾：浏览器本地运行能力、Markdown 渲染生态成熟度、PWA → Tauri 演进平滑度。

## Goals / Non-Goals

**Goals:**
- 基于 React + TypeScript + Vite 构建纯前端 SPA
- CodeMirror 6 作为核心编辑器，react-markdown 作为渲染引擎
- 支持 GFM + Mermaid + KaTeX 扩展渲染
- IndexedDB 实现文档本地持久化存储
- 三种编辑模式（分栏/WYSIWYG/切换）、文件树 + 标签页管理、Diff 对比
- 亮色/暗色主题、导入导出功能

**Non-Goals:**
- 不实现后端服务或云端同步
- 不实现多人实时协作
- 不实现用户账号系统
- 不实现 MDX 自定义组件
- 第一阶段不做移动端适配
- 不在此阶段集成 Tauri 桌面打包

## Decisions

### 1. 技术栈：React + TypeScript + Vite

**选择 React 的理由：**
- Markdown 生态最成熟：react-markdown、remark/rehype 插件体系完善
- CodeMirror 6 有官方 React 封装（@codemirror/view + @uiw/react-codemirror）
- Mermaid、KaTeX 均有 React 封装库
- 社区庞大，后期维护成本低
- PWA 打包为 Tauri 的经验丰富

**备选方案：**
- Vue 3：生态同样不错但 Markdown 相关库封装较少
- Svelte：编译时体积小但生态年轻，Mermaid/KaTeX 集成案例少

### 2. 编辑器：CodeMirror 6

**选择理由：**
- 模块化架构，按需加载扩展（markdown 语法高亮、折叠、搜索替换）
- 移动端友好，支持触摸操作
- 性能优秀，百万行文档无压力
- 活跃维护，社区成熟

**备选方案：**
- Monaco Editor：VS Code 内核，功能更强但包体积大（~5MB+），对纯前端场景过重
- Slate.js：更适合富文本而非 Markdown 源码编辑

### 3. 渲染引擎：react-markdown + remark/rehype

**选择理由：**
- 基于 unified 生态，插件体系强大
- remark-gfm 提供 GFM 扩展，rehype-katex 支持数学公式
- 渲染为 React 组件树，可自定义各元素渲染
- 安全：默认不处理 HTML，防 XSS

**Mermaid 处理：**
- 自定义 code block renderer，检测 `mermaid` 语言标识
- 使用 mermaid.run() API 在客户端渲染 SVG

### 4. 存储方案：IndexedDB + idb

**选择理由：**
- IndexedDB 是浏览器端唯一的大容量异步存储方案
- idb 库提供 Promise 风格 API，开发体验好
- 支持结构化数据（文档元数据 + 内容分离存储）

**存储结构：**
```
Documents Store: { id, title, content, folderId, createdAt, updatedAt, isDraft }
Folders Store:   { id, name, parentId, sortOrder }
Versions Store:  { id, documentId, content, timestamp }  // Diff 历史版本
```

### 5. 文档 Diff：diff 库

**选择理由：**
- `diff` 库是纯 JavaScript 实现，支持字符级和行级差异计算
- 轻量，无外部依赖
- 可自定义差异展示 UI（双栏 + 行内高亮）

### 6. 项目结构

```
src/
├── components/
│   ├── editor/          # CodeMirror 编辑器封装
│   ├── preview/         # Markdown 渲染预览
│   ├── sidebar/         # 文件树侧边栏
│   ├── tabs/            # 标签页管理
│   ├── diff/            # Diff 对比组件
│   ├── toolbar/         # 工具栏
│   └── layout/          # 布局组件
├── hooks/               # 自定义 Hooks
├── store/               # 状态管理 (zustand)
├── db/                  # IndexedDB 封装
├── utils/               # 工具函数
├── types/               # TypeScript 类型定义
└── styles/              # 全局样式 + 主题变量
```

### 7. 状态管理：Zustand

**选择理由：**
- 轻量（< 1KB），API 简洁
- 支持 TypeScript，无需 Provider 包裹
- 适合中大型 SPA 的多模块状态管理（编辑器状态、文档列表、UI 状态）
- 内置 persist 中间件，轻松对接 localStorage/IndexedDB

### 8. 路由：React Router（可选）

初期不需要路由，应用为单页面工作区模式。后期若需独立设置页或帮助页，再引入 react-router。

## Risks / Trade-offs

- **[性能风险] 大文档 Mermaid 渲染**：大型流程图可能在客户端渲染缓慢 -> 使用 Web Worker 隔离 Mermaid 渲染
- **[存储风险] IndexedDB 浏览器兼容性**：不同浏览器存储配额不同 -> 实现容量检测与用户提示
- **[PDF 导出风险] 纯前端 PDF 生成**：中文排版、页眉页脚、分页控制可能不够精细 -> 优先用浏览器打印 API（@media print 样式），备选 jsPDF
- **[复杂度风险] WYSIWYG 模式**：即时渲染编辑器的光标同步、Undo/Redo 栈管理较复杂 -> 优先完成分栏模式，WYSIWYG 作为增强功能
