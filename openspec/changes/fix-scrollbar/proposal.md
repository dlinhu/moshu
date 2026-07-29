# Proposal: Fix Scrollbar Missing

## Why

用户打开 md 文件后，编辑器/预览区没有滚动条，无法查看长文档。

## Root Cause

编辑器容器可能设置了 `overflow: hidden` 或缺少明确的 `overflow` 样式，导致内容超出容器时无法滚动。

## Fix Target

确保编辑器和预览区有正确的 `overflow-y: auto` 样式，在内容超出时显示滚动条。