# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-28

### Added

#### 核心功能
- **编辑器核心** - CodeMirror 6 编辑器，支持 Markdown 语法高亮
- **实时预览** - react-markdown 渲染，支持 GFM、Mermaid、KaTeX
- **多种模式** - 分栏、即时渲染、纯编辑、纯预览四种模式
- **文档管理** - 文件树导航、多标签页、文件夹组织
- **本地存储** - IndexedDB 持久化，自动保存，草稿恢复
- **文档对比** - Git-style Diff，双栏可视化对比
- **导入导出** - 支持 .md、HTML、PDF、Word (.docx)、PNG

#### 菜单系统
- **文件菜单** - 新建、打开、保存、另存为、导出
- **编辑菜单** - 撤销、重做、复制、粘贴、全选
- **视图菜单** - 切换侧边栏、切换主题
- **工具栏** - 常用操作图标按钮

#### 快捷键
- 全局快捷键支持（Ctrl+N/O/S/Z/Y/B 等）
- 可视化快捷键帮助面板（Ctrl+/）

#### 特色功能（第一轮）
- **大纲导航** - 文档标题树，点击跳转
- **全文搜索** - Ctrl+Shift+F 搜索所有文档
- **字数统计** - 实时字数、字符、行数统计
- **拼写检查** - 实时拼写错误检测
- **导出增强** - Word (.docx)、PNG 图片导出

#### 特色功能（第二轮）
- **阅读模式** - Ctrl+Shift+R 沉浸式阅读
- **Markdown 模板** - 预设模板（文档、博客、简历等）
- **主题商店** - 7 套精美主题（GitHub、Notion、Bear、Obsidian）
- **代码片段库** - 收藏代码块，快速插入
- **版本历史** - 文档快照与历史恢复
- **思维导图** - 标题结构转可视化脑图
- **表格生成器** - 可视化表格编辑器
- **图片上传** - 拖拽/粘贴图片上传到图床

#### 桌面端
- **Tauri 打包** - Windows 安装包生成
- **原生文件系统** - 导入/导出本地文件

### Technical
- React 18 + TypeScript + Vite 5
- CodeMirror 6 编辑器引擎
- Zustand 状态管理
- IndexedDB 本地存储
- Tauri 2 桌面端框架
- Vitest + Playwright 测试

## [0.1.0] - 2026-07-28

### Added
- 项目初始化
- 基础编辑器框架
- Vite + React + TypeScript 脚手架