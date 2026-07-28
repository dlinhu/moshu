---
comet_change: markdown-editor
role: technical-design
canonical_spec: openspec
---

# Markdown Editor — Technical Design

## 概述

跨平台 Markdown 编辑预览器，Web 优先纯前端 SPA，React + TypeScript + Vite 构建，后期可通过 Tauri 打包为桌面端。

## 架构设计

### 组件树

```
App
├── Layout
│   ├── Sidebar (左侧文件树)
│   │   ├── FileTree → FileTreeNode + ContextMenu
│   │   └── 新建文件/文件夹入口
│   ├── MainArea
│   │   ├── TabBar (顶部: 文档标签 + 模式切换 Tab)
│   │   └── EditorArea
│   │       ├── SplitMode (分栏: CodeMirror | ResizeHandle | Preview)
│   │       ├── WysiwygMode (即时渲染)
│   │       ├── EditOnlyMode (纯编辑)
│   │       └── PreviewOnlyMode (纯预览)
│   └── StatusBar (行/列数, 保存状态, 快捷键提示)
├── DiffView (对比视图)
│   ├── DiffTextMode (Git-style 统一视图)
│   └── DiffVisualMode (双栏并排)
├── ImportDialog / ExportDialog
└── DraftRecoveryDialog
```

### 数据流

```
React 组件 ←→ Zustand Store ←→ IndexedDB (idb)
     │              │
     ▼              ▼
  docStore      autosave middleware
  uiStore       (3s debounce + dirty tracking)
  diffStore
```

### Store 拆分

| Store | 职责 | 持久化 |
|-------|------|--------|
| docStore | 文档CRUD、当前文档、标签页状态、编辑内容 | 是 |
| uiStore | 侧边栏开合、主题、编辑模式、布局状态 | 是 |
| diffStore | Diff 源/目标文档、对比模式 | 否 |

## 数据库 Schema (IndexedDB)

```
database: md-editor-db (v1)

objectStore: documents  { keyPath: id }
  id, title, content, folderId, createdAt, updatedAt, isDraft, sortOrder
  index: folderId, updatedAt

objectStore: folders    { keyPath: id }
  id, name, parentId, sortOrder
  index: parentId

objectStore: versions   { keyPath: id }
  id, documentId, content, createdAt
  index: documentId

objectStore: settings   { keyPath: key }
  key, value
```

## 核心技术决策

### 编辑器：CodeMirror 6

- @uiw/react-codemirror 封装，Markdown 语言模式
- 扩展：syntaxHighlighting、foldGutter、search(ctrl+f)、bracketMatching
- 主题跟随系统：oneDark(暗) / githubLight(亮)

### 渲染引擎

- react-markdown + remark-gfm（GFM 扩展）+ rehype-katex（数学公式）
- Mermaid：自定义 code renderer，检测 `mermaid` lang → mermaid.run() 渲染 SVG
- 代码高亮：rehype-highlight

### 自动保存

- Zustand persist 中间件 + 自定义 IndexedDB storage adapter
- 编辑 onChange → 标记 dirty → 3s 防抖 → IndexedDB 写入
- 关闭标签时若 dirty → 立即写入 + isDraft=true
- 启动时扫描 isDraft → 提示恢复

### Diff 对比

- jsdiff 库：diffLines() 获取差异块
- 双栏模式：左旧右新并排渲染
- Git 模式：- 红色删除行 / + 绿色新增行

### 导入导出

| 操作 | 实现 |
|------|------|
| 导入 .md | showOpenFilePicker + 拖拽事件 |
| 导出 .md | Blob + URL.createObjectURL + a下载 |
| 导出 HTML | 渲染 DOM → outerHTML → 内联样式 → Blob |
| 导出 PDF | window.print() 主方案, html2canvas+jsPDF 降级 |

### 主题系统

- CSS 变量定义亮/暗色值：`data-theme="light|dark"`
- 编辑器随系统主题：CodeMirror oneDark / githubLight
- 预览区：独立 `.markdown-body` CSS 变量

## 测试策略

| 层级 | 工具 | 范围 |
|------|------|------|
| 单元测试 | Vitest | hooks、store、utils 纯逻辑 |
| 组件测试 | Vitest + @testing-library/react | 关键交互组件 |
| E2E | Playwright | 创建→编辑→保存→导出→对比 核心流程 |

## 风险与缓解

- **WYSIWYG 复杂度**：分栏模式优先实现，WYSIWYG 第二阶段
- **Mermaid 大图渲染**：Web Worker 隔离，避免阻塞主线程
- **PDF 中文排版**：主用浏览器打印 API，jsPDF 为降级方案
- **IndexedDB 配额**：启动检测 available 容量，超限提示清理
