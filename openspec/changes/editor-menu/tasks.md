# Tasks: Editor Menu System

## Task 1: 创建菜单组件结构
- [x] 创建 `src/components/menu/MenuBar.tsx`
- [x] 创建 `src/components/menu/MenuDropdown.tsx`
- [x] 创建 `src/components/menu/MenuItem.tsx`
- [x] 创建 `src/components/menu/Toolbar.tsx`
- [x] 创建 `src/styles/menu.css`

## Task 2: 实现文件菜单
- [x] 实现新建功能（调用 docStore.addDocument + openTab）
- [x] 实现打开功能（调用 importMarkdownFiles）
- [x] 实现保存功能（调用 useAutosave 立即保存）
- [x] 实现另存为功能（调用 exportMarkdown）
- [x] 实现导出功能（打开 ExportDialog）

## Task 3: 实现编辑菜单
- [x] 实现撤销功能（CodeMirror undo）
- [x] 实现重做功能（CodeMirror redo）
- [x] 实现复制/粘贴/全选（浏览器原生或 CodeMirror）

## Task 4: 实现视图菜单
- [x] 实现切换侧边栏（调用 uiStore.toggleSidebar）
- [x] 实现切换主题（调用 uiStore.setTheme）

## Task 5: 实现工具栏
- [x] 新建按钮
- [x] 打开按钮
- [x] 保存按钮
- [x] 导出按钮

## Task 6: 实现快捷键系统
- [x] 创建 `src/hooks/useKeyboardShortcuts.ts`
- [x] 注册所有快捷键
- [x] 处理组合键（Ctrl+Shift+X）
- [x] 防止默认浏览器行为

## Task 7: 集成到 App
- [x] 在 App.tsx 中引入 MenuBar
- [x] 在 App.tsx 中注册 useKeyboardShortcuts
- [x] 调整布局避免遮挡

## Task 8: 测试
- [x] 组件测试
- [x] 快捷键测试
- [x] E2E 测试更新