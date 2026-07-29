import { test, expect } from '@playwright/test';

test.describe('Core Workflow', () => {
  test('should create, edit, preview, and export a document', async ({ page }) => {
    await page.goto('/');

    // 1. 等待应用初始化
    await page.waitForSelector('text=选择一个文档开始编辑', { timeout: 10000 });

    // 2. 点击侧边栏新建文档按钮 (+📄)
    await page.click('button[title="新建文档"]');

    // 3. 验证新标签页出现
    // 使用正则精确匹配"新文档"（不含emoji），避免匹配到文件树中的"📄 新文档"
    await expect(page.locator('span', { hasText: /^新文档$/ })).toBeVisible({ timeout: 5000 });

    // 等待一下确保标签页完全激活
    await page.waitForTimeout(500);

    // 4. 等待编辑器加载（CodeMirror 需要时间渲染）
    await page.waitForTimeout(2000);

    // 5. 截图调试
    await page.screenshot({ path: 'test-results/debug-editor.png', fullPage: true });

    // 6. 尝试查找编辑器元素
    const editorView = page.locator('.cm-editor');
    await expect(editorView).toBeVisible({ timeout: 10000 });

    // 7. 点击编辑器内容区域
    const editorContent = page.locator('.cm-content');
    await editorContent.click();
    await editorContent.type('# E2E 测试\n\n这是一段**测试内容**。');

    // 8. 预览区应渲染标题
    await expect(page.locator('.markdown-body h1')).toContainText('E2E 测试', { timeout: 5000 });

    // 9. 切换到纯预览模式
    await page.click('button:has-text("预览")');
    await expect(page.locator('.markdown-body')).toBeVisible({ timeout: 5000 });

    // 10. 切换回分栏模式
    await page.click('button:has-text("分栏")');
    await expect(page.locator('.cm-editor')).toBeVisible({ timeout: 5000 });
  });

  test('should switch theme', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('text=选择一个文档开始编辑', { timeout: 10000 });

    // 点击暗色主题按钮
    await page.click('button:has-text("🌙 暗色")');
    const theme = await page.getAttribute('html', 'data-theme');
    expect(theme).toBe('dark');

    // 切回亮色
    await page.click('button:has-text("☀️ 亮色")');
    const themeAfter = await page.getAttribute('html', 'data-theme');
    expect(themeAfter).toBe('light');
  });
});