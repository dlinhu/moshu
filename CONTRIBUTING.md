# Contributing to MD Editor

感谢你考虑为 MD Editor 做贡献！

## 📋 目录

- [行为准则](#行为准则)
- [如何贡献](#如何贡献)
- [开发指南](#开发指南)
- [提交规范](#提交规范)
- [Pull Request 流程](#pull-request-流程)

---

## 行为准则

本项目采用贡献者公约作为行为准则。参与本项目即表示你同意遵守其条款。

---

## 如何贡献

### 报告 Bug

如果你发现了 Bug，请创建 [Issue](https://github.com/your-username/md-editor/issues)，包含：

1. **问题描述** - 清晰简洁地描述问题
2. **复现步骤** - 如何复现该问题
3. **预期行为** - 你期望发生什么
4. **实际行为** - 实际发生了什么
5. **环境信息** - 操作系统、浏览器版本等
6. **截图** - 如果适用，添加截图帮助解释

### 建议新功能

如果你有新功能建议，请创建 [Issue](https://github.com/your-username/md-editor/issues)，包含：

1. **功能描述** - 详细描述你想要的功能
2. **使用场景** - 为什么需要这个功能
3. **实现思路** - 如果有想法，简要描述实现方案

---

## 开发指南

### 环境要求

- Node.js 18+
- npm 9+ 或 pnpm 8+
- Rust（用于 Tauri 桌面端）

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/your-username/md-editor.git
cd md-editor

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 运行测试
npm run test

# 构建验证
npm run build
```

### 代码风格

- 使用 TypeScript 编写代码
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件使用函数式组件 + Hooks
- 样式使用 CSS 变量支持主题

### 目录结构

```
src/
├── components/     # React 组件
├── hooks/          # 自定义 Hooks
├── store/          # Zustand 状态管理
├── db/             # IndexedDB 封装
├── utils/          # 工具函数
├── types/          # TypeScript 类型
└── styles/         # 样式文件
```

---

## 提交规范

本项目使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

### 格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具相关

### 示例

```
feat(editor): add code snippet library

- Add snippet sidebar component
- Support add/edit/delete snippets
- Quick insert by clicking

Closes #123
```

---

## Pull Request 流程

1. **Fork 仓库** - 点击右上角 Fork 按钮

2. **创建分支**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **编写代码** - 确保代码质量和测试通过

4. **提交更改**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

5. **推送分支**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **创建 PR** - 在 GitHub 上创建 Pull Request

### PR 检查清单

- [ ] 代码遵循项目风格
- [ ] 添加了必要的测试
- [ ] 所有测试通过
- [ ] 文档已更新（如需要）
- [ ] 提交消息遵循规范

---

## 🙏 感谢

感谢所有贡献者的付出！

<a href="https://github.com/your-username/md-editor/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=your-username/md-editor" />
</a>