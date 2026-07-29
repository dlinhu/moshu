import { useMemo, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';

interface MindmapNode {
  id: string;
  text: string;
  level: number;
  children: MindmapNode[];
}

interface MindmapViewProps {
  content: string;
}

// 解析Markdown标题结构
function parseHeadings(content: string): MindmapNode[] {
  const lines = content.split('\n');
  const root: MindmapNode = { id: 'root', text: '文档', level: 0, children: [] };
  const stack: MindmapNode[] = [root];

  lines.forEach((line, index) => {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const node: MindmapNode = {
        id: `node-${index}`,
        text,
        level,
        children: [],
      };

      // 找到父节点
      while (stack.length > 1 && stack[stack.length - 1].level >= level) {
        stack.pop();
      }

      stack[stack.length - 1].children.push(node);
      stack.push(node);
    }
  });

  return root.children;
}

// 布局节点接口
interface LayoutNode {
  id: string;
  text: string;
  x: number;
  y: number;
  width: number;
  children: LayoutNode[];
}

// 计算树的布局
function layoutTree(
  nodes: MindmapNode[],
  startX: number,
  startY: number,
  levelGap: number,
  nodeGap: number
): { nodes: LayoutNode[]; width: number; height: number } {
  const layoutNodes: LayoutNode[] = [];
  let currentY = startY;
  let maxWidth = startX;

  function layoutNode(node: MindmapNode, x: number): LayoutNode {
    const textWidth = Math.max(node.text.length * 12 + 20, 60);
    const layoutChildren: LayoutNode[] = [];

    for (const child of node.children) {
      const layoutChild = layoutNode(child, x + textWidth + levelGap);
      layoutChildren.push(layoutChild);
    }

    const nodeY = layoutChildren.length > 0
      ? (layoutChildren[0].y + layoutChildren[layoutChildren.length - 1].y) / 2
      : currentY;

    const result: LayoutNode = {
      id: node.id,
      text: node.text,
      x,
      y: nodeY,
      width: textWidth,
      children: layoutChildren,
    };

    if (layoutChildren.length === 0) {
      currentY += nodeGap;
    }

    maxWidth = Math.max(maxWidth, x + textWidth);

    return result;
  }

  for (const node of nodes) {
    const layoutNodeResult = layoutNode(node, startX);
    layoutNodes.push(layoutNodeResult);
  }

  return {
    nodes: layoutNodes,
    width: maxWidth + 50,
    height: currentY + 50,
  };
}

export function MindmapView({ content }: MindmapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { nodes, width, height } = useMemo(() => {
    const headings = parseHeadings(content);
    return layoutTree(headings, 50, 30, 60, 40);
  }, [content]);

  // 渲染SVG节点
  const renderNodes = useCallback((nodes: any[]): JSX.Element[] => {
    const elements: JSX.Element[] = [];

    function render(node: any, level: number) {
      // 节点背景色
      const colors = [
        'var(--accent-color)',
        '#4caf50',
        '#ff9800',
        '#9c27b0',
        '#00bcd4',
        '#e91e63',
      ];
      const bgColor = colors[level % colors.length];

      // 添加节点矩形
      elements.push(
        <g key={node.id}>
          <rect
            x={node.x}
            y={node.y - 12}
            width={node.width}
            height={24}
            rx={4}
            fill={bgColor}
            opacity={level === 0 ? 1 : 0.85}
          />
          <text
            x={node.x + node.width / 2}
            y={node.y + 4}
            textAnchor="middle"
            fill="#fff"
            fontSize={level === 0 ? 13 : 12}
            fontWeight={level === 0 ? 600 : 400}
          >
            {node.text.length > 15 ? node.text.substring(0, 15) + '...' : node.text}
          </text>
        </g>
      );

      // 添加连接线
      for (const child of node.children) {
        elements.push(
          <path
            key={`line-${node.id}-${child.id}`}
            d={`M ${node.x + node.width} ${node.y}
                C ${node.x + node.width + 20} ${node.y},
                  ${child.x - 20} ${child.y},
                  ${child.x} ${child.y}`}
            fill="none"
            stroke="var(--border-color)"
            strokeWidth={1.5}
          />
        );
        render(child, level + 1);
      }
    }

    for (const node of nodes) {
      render(node, 0);
    }

    return elements;
  }, []);

  // 导出PNG
  const handleExport = async () => {
    if (!containerRef.current) return;
    try {
      const dataUrl = await toPng(containerRef.current, {
        backgroundColor: 'var(--bg-primary)',
      });
      const link = document.createElement('a');
      link.download = 'mindmap.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('导出失败:', error);
    }
  };

  if (nodes.length === 0) {
    return (
      <div
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div>文档中没有标题</div>
        <div style={{ fontSize: '12px' }}>使用 # 添加标题来生成思维导图</div>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* 导出按钮 */}
      <div style={{ padding: '8px', borderBottom: '1px solid var(--border-color)' }}>
        <button
          onClick={handleExport}
          style={{
            width: '100%',
            padding: '6px 12px',
            background: 'var(--accent-color)',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
          }}
        >
          导出 PNG
        </button>
      </div>

      {/* 思维导图区域 */}
      <div
        ref={containerRef}
        style={{ flex: 1, overflow: 'auto', background: 'var(--bg-primary)' }}
      >
        <svg width={width} height={height} style={{ minWidth: '100%', minHeight: '100%' }}>
          {renderNodes(nodes)}
        </svg>
      </div>
    </div>
  );
}