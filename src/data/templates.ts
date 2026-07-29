/**
 * Markdown 模板数据
 */

export interface MarkdownTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
}

export const templates: MarkdownTemplate[] = [
  {
    id: 'blank',
    name: '空白文档',
    description: '从空白开始',
    content: '',
  },
  {
    id: 'technical',
    name: '技术文档',
    description: '适用于技术文档撰写',
    content: `# 标题

## 概述

简要描述文档内容。

## 功能特性

- 特性 1
- 特性 2
- 特性 3

## 安装

\`\`\`bash
npm install package-name
\`\`\`

## 使用方法

\`\`\`javascript
// 示例代码
const example = 'Hello World';
console.log(example);
\`\`\`

## API 文档

### 方法名

**参数:**
- \`param1\` - 参数说明

**返回值:**
- 返回值说明

## 注意事项

- 注意事项 1
- 注意事项 2

## 更新日志

### v1.0.0
- 初始版本
`,
  },
  {
    id: 'blog',
    name: '博客文章',
    description: '适用于博客文章撰写',
    content: `# 文章标题

> 作者：作者名
> 日期：${new Date().toLocaleDateString('zh-CN')}
> 标签：标签1, 标签2

## 引言

在这里写引言内容...

## 正文

### 第一部分

正文内容...

### 第二部分

正文内容...

## 总结

总结内容...

---

*感谢阅读！*
`,
  },
  {
    id: 'meeting',
    name: '会议纪要',
    description: '适用于会议记录',
    content: `# 会议纪要

**会议主题:** 会议主题
**会议时间:** ${new Date().toLocaleDateString('zh-CN')}
**会议地点:** 地点
**主持人:** 主持人
**参会人员:** 人员1, 人员2, 人员3
**记录人:** 记录人

---

## 会议议程

1. 议程一
2. 议程二
3. 议程三

## 会议内容

### 议题一：议题名称

**讨论内容:**
- 内容 1
- 内容 2

**决议:**
- 决议内容

### 议题二：议题名称

**讨论内容:**
- 内容 1
- 内容 2

**决议:**
- 决议内容

## 待办事项

| 事项 | 负责人 | 截止日期 | 状态 |
|------|--------|----------|------|
| 事项1 | 负责人 | 日期 | 待办 |
| 事项2 | 负责人 | 日期 | 待办 |

## 下次会议

- 时间：
- 议题：

---

*记录人签名：*
`,
  },
  {
    id: 'readme',
    name: 'README',
    description: '项目 README 模板',
    content: `# 项目名称

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

简短的项目描述。

## 功能特性

- ✨ 特性 1
- 🚀 特性 2
- 💡 特性 3

## 快速开始

### 环境要求

- Node.js >= 16.0
- npm >= 7.0

### 安装

\`\`\`bash
# 克隆项目
git clone https://github.com/username/project.git

# 进入目录
cd project

# 安装依赖
npm install
\`\`\`

### 运行

\`\`\`bash
npm run dev
\`\`\`

### 构建

\`\`\`bash
npm run build
\`\`\`

## 项目结构

\`\`\`
project/
├── src/          # 源代码
├── docs/         # 文档
├── tests/        # 测试
└── README.md     # 说明文档
\`\`\`

## 使用示例

\`\`\`javascript
import { something } from 'project';

// 使用示例
something();
\`\`\`

## 配置说明

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| config1 | 配置说明 | default1 |
| config2 | 配置说明 | default2 |

## 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (\`git checkout -b feature/AmazingFeature\`)
3. 提交更改 (\`git commit -m 'Add some AmazingFeature'\`)
4. 推送到分支 (\`git push origin feature/AmazingFeature\`)
5. 提交 Pull Request

## 更新日志

### [1.0.0] - ${new Date().toLocaleDateString('zh-CN')}
- 初始版本发布

## 许可证

本项目采用 [MIT](LICENSE) 许可证。

## 联系方式

- 作者：作者名
- 邮箱：email@example.com
- 项目地址：https://github.com/username/project
`,
  },
];