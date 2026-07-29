# Tasks: Editor Menu System

## Task 1: 创建菜单组件结构
- [ ] 创建 `src/components/menu/MenuBar.tsx`
- [ ] 创建 `src/components/menu/MenuDropdown.tsx`
- [ ] 创建 `src/components/menu/MenuItem.tsx`
- [ ] 创建 `src/components/menu/Toolbar.tsx`
- [ ] 创建 `src/styles/menu.css`

## Task 2: 实现文件菜单
- [ ] 实现新建功能（调用 docStore.addDocument + openTab）
- [ ] 实现打开功能（调用 importMarkdownFiles）
- [ ] 实现保存功能（调用 useAutosave 立即保存）
- [ ] 实现另存为功能（调用 exportMarkdown）
- [ ] 实现导出功能（打开 ExportDialog）

## Task 3: 实现编辑菜单
- [ ] 实现撤销功能（CodeMirror undo）
- [ ] 实现重做功能（CodeMirror redo）
- [ ] 实现复制/粘贴/全选（浏览器原生或 CodeMirror）

## Task 4: 实现视图菜单
- [ ] 实现切换侧边栏（调用 uiStore.toggleSidebar）
- [ ] 实现切换主题（调用 uiStore.setTheme）

## Task 5: 实现工具栏
- [ ] 新建按钮
- [ ] 打开按钮
- [ ] 保存按钮
- [ ] 导出按钮

## Task 6: 实现快捷键系统
- [ ] 创建 `src/hooks/useKeyboardShortcuts.ts`
- [ ] 注册所有快捷键
- [ ] 处理组合键（Ctrl+Shift+X）
- [ ] 防止默认浏览器行为

## Task 7: 集成到 App
- [ ] 在 App.tsx 中引入 MenuBar
- [ ] 在 App.tsx 中注册 useKeyboardShortcuts
- [ ] 调整布局避免遮挡

## Task 8: 测试
- [ ] 组件测试
- [ ] 快捷键测试
- [ ] E2E 测试更新