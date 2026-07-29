# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core-workflow.spec.ts >> Core Workflow >> should create, edit, preview, and export a document
- Location: tests\e2e\core-workflow.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=新文档')
Expected: visible
Error: strict mode violation: locator('text=新文档') resolved to 2 elements:
    1) <span>📄 新文档</span> aka getByText('📄 新文档')
    2) <span>新文档</span> aka getByText('新文档', { exact: true })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=新文档')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]: 文件
        - generic [ref=e8]:
          - button "+📄" [active] [ref=e9] [cursor=pointer]
          - button "+📁" [ref=e10] [cursor=pointer]
      - generic [ref=e11]: 📄 新文档
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e17] [cursor=pointer]:
          - generic [ref=e18]: 新文档
          - generic "关闭" [ref=e19]: ×
        - generic [ref=e20]:
          - button "分栏" [ref=e21] [cursor=pointer]
          - button "编辑" [ref=e22] [cursor=pointer]
          - button "预览" [ref=e23] [cursor=pointer]
      - generic [ref=e24]:
        - generic [ref=e25]:
          - button "B" [ref=e26] [cursor=pointer]
          - button "I" [ref=e27] [cursor=pointer]
          - button "H" [ref=e28] [cursor=pointer]
          - button "🔗" [ref=e29] [cursor=pointer]
          - button "🖼" [ref=e30] [cursor=pointer]
          - 'button "```" [ref=e31] [cursor=pointer]'
          - button "•" [ref=e32] [cursor=pointer]
          - button "1." [ref=e33] [cursor=pointer]
          - button ">" [ref=e34] [cursor=pointer]
        - generic [ref=e39]:
          - generic [ref=e40]: "1"
          - textbox [ref=e45]:
            - generic [ref=e46]: 开始编写 Markdown...
  - generic [ref=e49]:
    - generic [ref=e50]: 1 个文档
    - generic [ref=e51]: 1 个标签页
    - button "🌙 暗色" [ref=e52] [cursor=pointer]
    - button "侧边栏" [ref=e53] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Core Workflow', () => {
  4  |   test('should create, edit, preview, and export a document', async ({ page }) => {
  5  |     await page.goto('/');
  6  | 
  7  |     // 1. 等待应用初始化
  8  |     await page.waitForSelector('text=选择一个文档开始编辑', { timeout: 10000 });
  9  | 
  10 |     // 2. 点击侧边栏新建文档按钮 (+📄)
  11 |     await page.click('button[title="新建文档"]');
  12 | 
  13 |     // 3. 验证新标签页出现
  14 |     const tab = page.locator('text=新文档');
> 15 |     await expect(tab).toBeVisible({ timeout: 5000 });
     |                       ^ Error: expect(locator).toBeVisible() failed
  16 | 
  17 |     // 4. 等待编辑器加载（CodeMirror 需要时间渲染）
  18 |     await page.waitForTimeout(2000);
  19 | 
  20 |     // 5. 截图调试
  21 |     await page.screenshot({ path: 'test-results/debug-editor.png', fullPage: true });
  22 | 
  23 |     // 6. 尝试查找编辑器元素
  24 |     const editorView = page.locator('.cm-editor');
  25 |     await expect(editorView).toBeVisible({ timeout: 10000 });
  26 | 
  27 |     // 7. 点击编辑器内容区域
  28 |     const editorContent = page.locator('.cm-content');
  29 |     await editorContent.click();
  30 |     await editorContent.type('# E2E 测试\n\n这是一段**测试内容**。');
  31 | 
  32 |     // 8. 预览区应渲染标题
  33 |     await expect(page.locator('.markdown-body h1')).toContainText('E2E 测试', { timeout: 5000 });
  34 | 
  35 |     // 9. 切换到纯预览模式
  36 |     await page.click('button:has-text("预览")');
  37 |     await expect(page.locator('.markdown-body')).toBeVisible({ timeout: 5000 });
  38 | 
  39 |     // 10. 切换回分栏模式
  40 |     await page.click('button:has-text("分栏")');
  41 |     await expect(page.locator('.cm-editor')).toBeVisible({ timeout: 5000 });
  42 |   });
  43 | 
  44 |   test('should switch theme', async ({ page }) => {
  45 |     await page.goto('/');
  46 |     await page.waitForSelector('text=选择一个文档开始编辑', { timeout: 10000 });
  47 | 
  48 |     // 点击暗色主题按钮
  49 |     await page.click('button:has-text("🌙 暗色")');
  50 |     const theme = await page.getAttribute('html', 'data-theme');
  51 |     expect(theme).toBe('dark');
  52 | 
  53 |     // 切回亮色
  54 |     await page.click('button:has-text("☀️ 亮色")');
  55 |     const themeAfter = await page.getAttribute('html', 'data-theme');
  56 |     expect(themeAfter).toBe('light');
  57 |   });
  58 | });
```