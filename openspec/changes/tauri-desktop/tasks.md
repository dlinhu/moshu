# Tasks: Tauri Desktop Packaging

## Task 1: 安装依赖
- [x] 检查 Rust 环境（rustc --version）
- [x] 安装 Tauri CLI（npm install -D @tauri-apps/cli）
- [x] 安装 Tauri API（npm install @tauri-apps/api）

## Task 2: 初始化 Tauri
- [x] 运行 `npm run tauri init`
- [x] 配置 `src-tauri/tauri.conf.json`
- [x] 配置应用元数据（名称、版本、ID）

## Task 3: 准备资源
- [x] 生成应用图标（Tauri 自动生成）

## Task 4: 调整构建配置
- [x] 确保 Vite 构建输出正确
- [x] 添加 package.json scripts（tauri dev/build）

## Task 5: 打包测试
- [x] 运行 `npm run tauri dev` 测试开发模式
- [x] 运行 `npm run tauri build` 生成安装包
- [x] 测试安装和运行

## Task 6: 文档更新
- [x] 记录构建产物位置