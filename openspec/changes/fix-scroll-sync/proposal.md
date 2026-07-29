# Proposal: Fix Scroll Sync in Split Mode

## Why

分栏模式下，源码编辑区和预览区的滚动条不同步，且源码侧没有显示滚动条，用户无法独立滚动编辑长文档。

## Root Cause

1. 编辑器容器高度设置问题，导致 CodeMirror 没有显示滚动条
2. 未实现滚动同步机制

## Fix Target

1. 确保编辑器和预览区各自有独立的滚动条
2. 实现滚动同步（编辑器滚动时预览区跟随）