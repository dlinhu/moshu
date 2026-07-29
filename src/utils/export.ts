export function exportMarkdown(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  downloadBlob(blob, filename.endsWith('.md') ? filename : `${filename}.md`);
}

/**
 * 基本的 HTML 清理，移除 script 标签和事件处理器
 * 注意：这是一个基本防护，导出内容来自用户自己的 Markdown，
 * 主要防止意外注入，不是完整的 HTML 净化方案
 */
function sanitizeHTML(html: string): string {
  // 移除 script 标签及其内容
  let sanitized = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  // 移除事件处理器属性 (onclick, onerror, onload 等)
  sanitized = sanitized.replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '');
  sanitized = sanitized.replace(/\s*on\w+\s*=\s*[^\s>]+/gi, '');
  return sanitized;
}

export function exportHTML(content: string, filename: string): void {
  // Build complete HTML page with inline styles
  const mdBody = document.querySelector('.markdown-body');
  const rawHtml = mdBody
    ? mdBody.outerHTML
    : `<div class="markdown-body">${content}</div>`;

  // 清理 HTML 内容，移除潜在的恶意脚本
  const html = sanitizeHTML(rawHtml);

  const fullHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${filename}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #333; }
    pre { background: #f5f5f5; padding: 1rem; border-radius: 4px; overflow-x: auto; }
    code { background: #f5f5f5; padding: 2px 4px; border-radius: 3px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    img { max-width: 100%; }
  </style>
</head>
<body>
  ${html}
</body>
</html>`;

  const blob = new Blob([fullHTML], { type: 'text/html;charset=utf-8' });
  downloadBlob(blob, filename.endsWith('.html') ? filename : `${filename}.html`);
}

export function exportPDF(): void {
  window.print();
}

export async function exportWord(content: string, filename: string): Promise<void> {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx');

  // 解析 Markdown 为段落
  const lines = content.split('\n');
  const paragraphs: InstanceType<typeof Paragraph>[] = [];

  lines.forEach((line) => {
    // 标题
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      paragraphs.push(
        new Paragraph({
          text,
          heading: HeadingLevel[`HEADING_${Math.min(level, 6)}` as keyof typeof HeadingLevel],
        })
      );
      return;
    }

    // 普通段落
    paragraphs.push(
      new Paragraph({
        children: [new TextRun(line || ' ')],
      })
    );
  });

  const doc = new Document({
    sections: [{ properties: {}, children: paragraphs }],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, filename.endsWith('.docx') ? filename : `${filename}.docx`);
}

export async function exportPNG(filename: string): Promise<void> {
  const { toPng } = await import('html-to-image');
  const mdBody = document.querySelector('.markdown-body');

  if (!mdBody) {
    throw new Error('未找到预览内容');
  }

  const dataUrl = await toPng(mdBody as HTMLElement, {
    quality: 1,
    pixelRatio: 2,
  });

  const link = document.createElement('a');
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  link.href = dataUrl;
  link.click();
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}