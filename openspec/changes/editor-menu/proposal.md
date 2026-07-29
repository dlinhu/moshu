# Proposal: Editor Menu System

## Why

当前 Markdown 编辑预览器缺少基本的文本编辑菜单入口，用户无法通过菜单或快捷键执行新建、打开、保存、导出等常见操作，只能依赖侧边栏按钮，操作路径长且不直观。

## What Changes

添加混合风格菜单系统（传统菜单栏 + 工具栏图标）和全快捷键支持：

### 新增 Capability

- `menu-system` — 顶部菜单栏 + 工具栏 + 快捷键系统

### 功能范围

**文件菜单**
- 新建 (Ctrl+N)
- 打开... (Ctrl+O) — 导入本地 .md 文件
- 保存 (Ctrl+S) — 保存到 IndexedDB
- 另存为... (Ctrl+Shift+S) — 导出副本
- 导出 (Ctrl+Shift+E)

**编辑菜单**
- 撤销 (Ctrl+Z)
- 重做 (Ctrl+Y)
- 复制 (Ctrl+C)
- 粘贴 (Ctrl+V)
- 全选 (Ctrl+A)

**视图菜单**
- 切换侧边栏 (Ctrl+B)
- 切换主题 (Ctrl+Shift+T)

**工具栏**
- 📄 新建、📂 打开、💾 保存、📤 导出 图标按钮

## Scope

- In:
  - 菜单栏组件
  - 工具栏组件
  - 全局快捷键注册
  - 文件操作（新建、打开、保存、导出）

- Out:
  - 云端存储
  - 自定义菜单配置
  - 打印预览以外的导出格式

## Acceptance

1. 点击「文件 → 新建」或 Ctrl+N → 创建新文档并打开标签页
2. 点击「文件 → 打开」或 Ctrl+O → 弹出文件选择器，导入 .md 文件
3. 编辑后 Ctrl+S → 自动保存到 IndexedDB
4. Ctrl+Shift+S → 下载为 .md 文件
5. 编辑器内 Ctrl+Z → 撤销编辑操作
6. Ctrl+B → 切换侧边栏显示/隐藏
7. 工具栏图标按钮功能正确