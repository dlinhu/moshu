# Proposal: Tauri Desktop Packaging

## Why

当前应用为纯 Web 应用，用户需要通过浏览器访问。打包为桌面应用可提供：
- 原生安装体验
- 离线使用能力
- 更好的文件系统集成
- 独立窗口运行

## What Changes

使用 **Tauri** 将 React 应用打包为跨平台桌面应用。

### 新增 Capability

- `desktop-app` — 原生桌面应用能力

### 功能范围

- 安装 Tauri CLI 和依赖
- 初始化 Tauri 配置
- 配置应用图标和元数据
- 打包为 Windows 安装包
- 测试桌面端运行

## Scope

- In:
  - Tauri 配置和打包流程
  - Windows 安装包生成
  - 基本桌面端测试

- Out:
  - macOS / Linux 打包（需要对应系统环境）
  - 应用签名和公证
  - 自动更新功能

## Acceptance

1. `npm run tauri dev` 启动桌面窗口
2. `npm run tauri build` 生成安装包
3. 安装后应用正常运行
4. 文件导入/导出功能正常