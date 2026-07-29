# MD Editor

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Tauri](https://img.shields.io/badge/Tauri-2.x-orange.svg)](https://tauri.app/)

> 一款现代化的跨平台 Markdown 编辑预览器，支持 Web 端和桌面端。

[English](./README_EN.md) | 简体中文

---

## ✨ 特性

### 核心功能

- 📝 **多种编辑模式** - 分栏、即时渲染（WYSIWYG）、纯编辑、纯预览
- 🎨 **实时预览** - 支持 GFM、Mermaid 流程图、KaTeX 数学公式
- 📁 **文档管理** - 文件树导航、多标签页、文件夹组织
- 💾 **本地存储** - IndexedDB 持久化，自动保存，草稿恢复
- 🔀 **文档对比** - Git-style Diff，双栏可视化对比
- 📤 **导入导出** - 支持 .md、HTML、PDF、Word (.docx)、PNG

### 特色功能

- 🎯 **大纲导航** - 文档标题树，快速跳转
- 🔍 **全文搜索** - Ctrl+Shift+F 搜索所有文档
- 📊 **字数统计** - 实时字数、字符、行数统计
- ⌨️ **快捷键面板** - Ctrl+/ 查看所有快捷键
- ✅ **拼写检查** - 实时拼写错误检测
- 📚 **代码片段库** - 收藏常用代码块，快速插入
- 🧠 **思维导图** - 标题结构转可视化脑图
- 📊 **表格生成器** - 可视化表格编辑器
- 🖼️ **图片上传** - 拖拽/粘贴图片上传到图床

### 主题系统

7 套精美主题一键切换：
- 浅色 / 深色（默认）
- GitHub Light / Dark
- Notion
- Bear
- Obsidian

---

## 🚀 快速开始

### Web 端

```bash
# 克隆仓库
git clone https://github.com/your-username/md-editor.git
cd md-editor

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 http://localhost:5173 查看应用。

### 桌面端

```bash
# 开发模式
npm run tauri:dev

# 构建安装包
npm run tauri:build
```

构建产物位于 `src-tauri/target/release/bundle/`。

---

## 📖 使用指南

### 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+N` | 新建文档 |
| `Ctrl+O` | 打开文件 |
| `Ctrl+S` | 保存 |
| `Ctrl+Shift+S` | 另存为 |
| `Ctrl+Shift+E` | 导出 |
| `Ctrl+Z` | 撤销 |
| `Ctrl+Y` | 重做 |
| `Ctrl+B` | 切换侧边栏 |
| `Ctrl+Shift+T` | 切换主题 |
| `Ctrl+Shift+R` | 阅读模式 |
| `Ctrl+Shift+F` | 全文搜索 |
| `Ctrl+/` | 快捷键面板 |

### Markdown 语法支持

- ✅ GFM（GitHub Flavored Markdown）
- ✅ 表格、任务列表、删除线
- ✅ 代码高亮（多种语言）
- ✅ Mermaid 流程图/时序图
- ✅ KaTeX 数学公式
- ✅ Emoji

---

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite 5 |
| 编辑器 | CodeMirror 6 |
| 渲染 | react-markdown + remark/rehype |
| 状态管理 | Zustand |
| 存储 | IndexedDB + idb |
| 桌面端 | Tauri 2 |
| 测试 | Vitest + Playwright |

---

## 📁 项目结构

```
md-editor/
├── src/                    # 源代码
│   ├── components/         # React 组件
│   │   ├── dialogs/        # 对话框组件
│   │   ├── editor/         # 编辑器组件
│   │   ├── layout/         # 布局组件
│   │   ├── menu/           # 菜单组件
│   │   ├── preview/        # 预览组件
│   │   ├── search/         # 搜索组件
│   │   ├── shortcuts/      # 快捷键面板
│   │   ├── sidebar/        # 侧边栏组件
│   │   └── tabs/           # 标签页组件
│   ├── data/               # 模板和数据
│   ├── db/                  # IndexedDB 封装
│   ├── hooks/              # React Hooks
│   ├── store/              # Zustand 状态管理
│   ├── styles/             # 样式文件
│   ├── types/              # TypeScript 类型定义
│   └── utils/              # 工具函数
├── src-tauri/              # Tauri 桌面端
├── tests/                  # 测试文件
├── docs/                   # 文档
└── openspec/               # OpenSpec 变更记录
```

---

## 🧪 测试

```bash
# 运行单元测试
npm run test

# 运行 E2E 测试
npm run test:e2e

# 构建验证
npm run build
```

---

## 🤝 贡献

欢迎贡献代码！请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详情。

### 开发流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目基于 [MIT License](./LICENSE) 开源。

---

## 🙏 致谢

- [CodeMirror](https://codemirror.net/) - 优秀的代码编辑器
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown 渲染
- [Tauri](https://tauri.app/) - 跨平台桌面应用框架
- [Mermaid](https://mermaid.js.org/) - 流程图渲染
- [KaTeX](https://katex.org/) - 数学公式渲染

---

## 📮 联系方式

如有问题或建议，请提交 [Issue](https://github.com/your-username/md-editor/issues)。

---

<p align="center">Made with ❤️ by <a href="https://github.com/your-username">Your Name</a></p>