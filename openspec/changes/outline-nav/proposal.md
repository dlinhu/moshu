# Proposal: Outline Navigation

## Why
长文档编辑时，用户需要快速跳转到不同章节。大纲导航提供文档标题树视图，点击即可跳转。

## What Changes
侧边栏新增「大纲」标签页，解析文档标题（# ## ###），点击跳转到对应位置。

### 新增 Capability
- `outline-nav` — 文档大纲导航

## Acceptance
1. 自动解析文档标题（h1-h6）
2. 显示标题树结构
3. 点击跳转到对应位置
4. 实时更新