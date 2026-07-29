# Design: Word Count

## Implementation
在 StatusBar 组件中订阅当前文档内容，实时计算统计信息。

### 计算
- 字数（中文）：匹配中文字符数
- 单词数（英文）：匹配英文单词数
- 字符数：总字符数（含空格）
- 行数：换行符数 + 1

### 组件
StatusBar.tsx 添加统计显示区域，使用 useEffect 监听内容变化。

## Files
- `src/components/layout/StatusBar.tsx` — 添加统计显示