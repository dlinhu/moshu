import { useMemo, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import mermaid from 'mermaid';
import 'katex/dist/katex.min.css';
import 'highlight.js/styles/github.css';
import '../../styles/markdown-body.css';

interface MarkdownPreviewProps {
  content: string;
}

// 初始化 mermaid
mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'strict',
});

function MermaidRenderer({ content }: { content: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useMemo(
    () => `mermaid-${Math.random().toString(36).slice(2, 10)}`,
    []
  );

  useEffect(() => {
    if (!ref.current) return;
    mermaid
      .render(id, content)
      .then(({ svg }) => {
        if (ref.current) {
          ref.current.innerHTML = svg;
        }
      })
      .catch(() => {
        if (ref.current) {
          ref.current.innerHTML = `<pre>Mermaid 渲染失败</pre>`;
        }
      });
  }, [content, id]);

  return <div ref={ref} />;
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScrollToLine = (e: CustomEvent<{ line: number; headingIndex?: number }>) => {
      if (!containerRef.current) return;

      // 查找所有标题元素
      const headings = containerRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
      if (headings.length === 0) return;

      // 使用标题索引滚动
      const index = e.detail.headingIndex ?? e.detail.line;
      if (index >= 0 && index < headings.length) {
        headings[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    window.addEventListener('editor-scroll-to-line', handleScrollToLine as EventListener);
    return () => {
      window.removeEventListener('editor-scroll-to-line', handleScrollToLine as EventListener);
    };
  }, []);

  return (
    <div className="markdown-body" ref={containerRef}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeHighlight]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const isMermaid = match && match[1] === 'mermaid';
            const codeContent = String(children).replace(/\n$/, '');

            if (isMermaid) {
              return <MermaidRenderer content={codeContent} />;
            }

            const isInline = !match && !String(children).includes('\n');
            if (isInline) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }

            return (
              <pre>
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}