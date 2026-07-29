# Design: Editor Menu System

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         App                                  │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │  MenuBar                                                ││
│  │  ├─ FileMenu (新建/打开/保存/另存为/导出)                ││
│  │  ├─ EditMenu (撤销/重做/复制/粘贴/全选)                  ││
│  │  ├─ ViewMenu (切换侧边栏/切换主题)                       ││
│  │  └─ Toolbar (📄 📂 💾 📤)                               ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │  Layout (existing)                                      ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## Component Design

### MenuBar.tsx

- 顶部固定定位
- 包含 MenuDropdown 组件和 Toolbar 组件
- 响应式布局

### MenuDropdown.tsx

- 下拉菜单组件
- 支持 hover 和 click 触发
- 显示菜单项和快捷键提示

### Toolbar.tsx

- 图标按钮组
- tooltip 显示功能说明

### useKeyboardShortcuts.ts

- 全局键盘事件监听
- 防止重复触发
- 支持组合键（Ctrl+Shift+X）

## Data Flow

```
用户操作 → MenuBar/Toolbar
         → useKeyboardShortcuts
         → 调用 store actions / utils
         → UI 更新
```

## Technical Decisions

| 决策 | 选择 | 理由 |
|------|------|------|
| 菜单定位 | fixed top | 始终可见 |
| 快捷键 | useEffect + keydown | 原生支持，无依赖 |
| 工具栏图标 | Unicode emoji | 无需额外资源 |
| 菜单项样式 | CSS 变量 | 主题一致 |

## Files

- `src/components/menu/MenuBar.tsx` — 菜单栏容器
- `src/components/menu/MenuDropdown.tsx` — 下拉菜单
- `src/components/menu/Toolbar.tsx` — 工具栏
- `src/components/menu/MenuItem.tsx` — 菜单项
- `src/hooks/useKeyboardShortcuts.ts` — 快捷键 hook
- `src/styles/menu.css` — 菜单样式