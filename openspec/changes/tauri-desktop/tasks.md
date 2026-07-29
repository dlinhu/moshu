# Tasks: Tauri Desktop Packaging

## Task 1: 安装依赖
- [ ] 检查 Rust 环境（rustc --version）
- [ ] 安装 Tauri CLI（npm install -D @tauri-apps/cli）
- [ ] 安装 Tauri API（npm install @tauri-apps/api）

## Task 2: 初始化 Tauri
- [ ] 运行 `npm run tauri init`
- [ ] 配置 `src-tauri/tauri.conf.json`
- [ ] 配置应用元数据（名称、版本、ID）

## Task 3: 准备资源
- [ ] 生成应用图标（32x32, 128x128, 256x256, ico）
- [ ] 放置到 `src-tauri/icons/`

## Task 4: 调整构建配置
- [ ] 确保 Vite 构建输出正确
- [ ] 添加 package.json scripts（tauri dev/build）

## Task 5: 打包测试
- [ ] 运行 `npm run tauri dev` 测试开发模式
- [ ] 运行 `npm run tauri build` 生成安装包
- [ ] 测试安装和运行

## Task 6: 文档更新
- [ ] 更新 README 添加打包说明
- [ ] 记录构建产物位置