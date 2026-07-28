## Why

现有的 Markdown 编辑器要么功能单一、要么依赖特定平台，缺少一个 Web 优先、可渐进打包为桌面端的通用文档编辑工作区。用户需要一个支持编辑、实时预览、版本对比、多文档管理的 All-in-One Markdown 编辑预览器，同时保持纯前端架构，无需后端服务即可完整运行。

## What Changes

- 新增完整的 Markdown 编辑预览器 Web 应用
- 支持三种编辑模式：分栏模式（编辑 | 预览）、即时渲染模式（WYSIWYG）、纯编辑/纯预览切换模式
- 支持 GFM 标准 Markdown 渲染 + Mermaid 图表 + KaTeX 数学公式扩展
- 实现文档管理：左侧文件树导航 + 顶部多标签页组合风格
- 实现 Git-style 纯文本 Diff 对比与双栏可视化对比
- 实现基于 IndexedDB 的本地文档存储，含自动保存与草稿管理
- 支持导入外部 .md 文件和导出为 HTML / PDF / 纯 Markdown
- 支持亮色/暗色主题切换

## Capabilities

### New Capabilities

- `markdown-editor-core`: Markdown 源码编辑与实时预览核心能力，含三种编辑模式切换
- `markdown-render`: GFM 标准渲染 + Mermaid 流程图 + KaTeX 数学公式扩展渲染
- `document-management`: 文件树侧边栏 + 多标签页管理的文档工作区
- `document-diff`: Git-style 纯文本差异对比 + 双栏可视化差异对比
- `document-storage`: IndexedDB 本地持久化存储 + 自动保存 + 草稿恢复
- `document-import-export`: 导入 .md 文件 + 导出 HTML / PDF / Markdown
- `theme-switching`: 亮色/暗色主题切换

### Modified Capabilities

<!-- 首次创建，无已有 capability 被修改 -->

## Impact

- 新增完整的前端项目：React + TypeScript + Vite
- 核心依赖：CodeMirror 6（编辑器）、react-markdown + remark/rehype 插件（渲染）、Mermaid（图表）、KaTeX（公式）、diff（对比）、idb（IndexedDB 封装）
- 浏览器 API 依赖：IndexedDB、File System Access API、Blob/File API
- 后期桌面打包：Tauri（不在此阶段实施）
- 不依赖任何后端服务
