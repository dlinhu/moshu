# Design: Tauri Desktop Packaging

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Tauri 应用架构                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Rust 后端 (Tauri Core)                              │   │
│  │  ├─ WebView 管理                                     │   │
│  │  ├─ 文件系统 API                                     │   │
│  │  └─ 窗口管理                                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ▲                                  │
│                          │ IPC                              │
│                          ▼                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  前端 (React + Vite)                                 │   │
│  │  ├─ UI 渲染                                          │   │
│  │  ├─ IndexedDB 存储                                    │   │
│  │  └─ 业务逻辑                                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Technical Decisions

| 决策 | 选择 | 理由 |
|------|------|------|
| 框架 | Tauri 2.x | 最新稳定版，性能好 |
| WebView | 系统 WebView | 包体小，无需打包 Chromium |
| 文件 API | @tauri-apps/api | Tauri 原生文件系统访问 |
| 构建工具 | Vite + Tauri CLI | 与现有项目一致 |

## Configuration

### tauri.conf.json 关键配置

```json
{
  "productName": "MD Editor",
  "version": "1.0.0",
  "identifier": "com.md-editor.app",
  "build": {
    "frontendDist": "../dist",
    "devUrl": "http://localhost:5173"
  },
  "bundle": {
    "active": true,
    "targets": ["nsis"],
    "icon": ["icons/icon.ico"]
  },
  "app": {
    "windows": [
      {
        "title": "MD Editor",
        "width": 1200,
        "height": 800,
        "resizable": true,
        "fullscreen": false
      }
    ]
  }
}
```

## Files

- `src-tauri/` — Tauri 后端代码
- `src-tauri/tauri.conf.json` — Tauri 配置
- `src-tauri/icons/` — 应用图标
- `package.json` — 添加 Tauri CLI 脚本

## Prerequisites

- Rust 工具链（rustup、cargo）
- Windows Build Tools（for NSIS）