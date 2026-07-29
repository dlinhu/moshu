import { describe, it, expect } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { MarkdownPreview } from '../../src/components/preview/MarkdownPreview';

describe('MarkdownPreview', () => {
  it('should render headings', () => {
    const { container } = render(<MarkdownPreview content="# Hello World" />);
    expect(container.querySelector('h1')).toBeTruthy();
    expect(container.querySelector('h1')?.textContent).toBe('Hello World');
  });

  it('should render bold text', () => {
    const { container } = render(<MarkdownPreview content="**bold** text" />);
    expect(container.querySelector('strong')).toBeTruthy();
  });

  it('should render links', () => {
    const { container } = render(
      <MarkdownPreview content="[link](https://example.com)" />
    );
    const a = container.querySelector('a');
    expect(a?.getAttribute('href')).toBe('https://example.com');
  });

  it('should render code blocks', () => {
    const { container } = render(
      <MarkdownPreview content={'```js\nconst x = 1;\n```'} />
    );
    expect(container.querySelector('pre')).toBeTruthy();
  });

  it('should render KaTeX math', async () => {
    const { container } = render(
      <MarkdownPreview content={'$E = mc^2$'} />
    );
    await waitFor(() => {
      expect(container.querySelector('.katex')).toBeTruthy();
    });
  });

  it('should render tables', () => {
    const { container } = render(
      <MarkdownPreview content={'| A | B |\n| --- | --- |\n| 1 | 2 |'} />
    );
    expect(container.querySelector('table')).toBeTruthy();
  });
});