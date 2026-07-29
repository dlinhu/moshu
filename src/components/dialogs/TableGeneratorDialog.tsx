import { useState } from 'react';

interface TableGeneratorDialogProps {
  onInsert: (table: string) => void;
  onClose: () => void;
}

export function TableGeneratorDialog({ onInsert, onClose }: TableGeneratorDialogProps) {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [cells, setCells] = useState<string[][]>(() =>
    Array(3).fill(null).map(() => Array(3).fill(''))
  );

  // 更新单元格内容
  const handleCellChange = (rowIndex: number, colIndex: number, value: string) => {
    const newCells = [...cells];
    newCells[rowIndex] = [...newCells[rowIndex]];
    newCells[rowIndex][colIndex] = value;
    setCells(newCells);
  };

  // 调整表格大小
  const handleSizeChange = (newRows: number, newCols: number) => {
    setRows(newRows);
    setCols(newCols);
    const newCells: string[][] = [];
    for (let i = 0; i < newRows; i++) {
      const row: string[] = [];
      for (let j = 0; j < newCols; j++) {
        row.push(cells[i]?.[j] || '');
      }
      newCells.push(row);
    }
    setCells(newCells);
  };

  // 生成Markdown表格
  const generateMarkdown = (): string => {
    if (rows === 0 || cols === 0) return '';

    const lines: string[] = [];

    // 表头行
    const headerLine = '| ' + (cells[0] || Array(cols).fill('')).join(' | ') + ' |';
    lines.push(headerLine);

    // 分隔行
    const separatorLine = '| ' + Array(cols).fill('---').join(' | ') + ' |';
    lines.push(separatorLine);

    // 数据行
    for (let i = 1; i < rows; i++) {
      const dataLine = '| ' + (cells[i] || Array(cols).fill('')).join(' | ') + ' |';
      lines.push(dataLine);
    }

    return lines.join('\n');
  };

  // 插入表格
  const handleInsert = () => {
    const table = generateMarkdown();
    onInsert(table);
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-primary)',
          borderRadius: '8px',
          width: '600px',
          maxWidth: '90vw',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 标题栏 */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h3 style={{ margin: 0 }}>表格生成器</h3>
          <button
            onClick={onClose}
            style={{
              padding: '4px 8px',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px',
              color: 'var(--text-primary)',
            }}
          >
            关闭
          </button>
        </div>

        {/* 大小设置 */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div>
              <label style={{ fontSize: '13px', marginRight: '8px' }}>行数:</label>
              <input
                type="number"
                min="1"
                max="20"
                value={rows}
                onChange={(e) => handleSizeChange(parseInt(e.target.value) || 1, cols)}
                style={{
                  width: '60px',
                  padding: '4px 8px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', marginRight: '8px' }}>列数:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={cols}
                onChange={(e) => handleSizeChange(rows, parseInt(e.target.value) || 1)}
                style={{
                  width: '60px',
                  padding: '4px 8px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>
        </div>

        {/* 表格编辑区 */}
        <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px' }}>
          <div style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            第一行为表头
          </div>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: '1px solid var(--border-color)',
            }}
          >
            <tbody>
              {Array.from({ length: rows }).map((_, rowIndex) => (
                <tr key={rowIndex}>
                  {Array.from({ length: cols }).map((_, colIndex) => (
                    <td
                      key={colIndex}
                      style={{
                        border: '1px solid var(--border-color)',
                        padding: 0,
                      }}
                    >
                      <input
                        type="text"
                        value={cells[rowIndex]?.[colIndex] || ''}
                        onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                        placeholder={rowIndex === 0 ? `列${colIndex + 1}` : ''}
                        style={{
                          width: '100%',
                          padding: '8px',
                          border: 'none',
                          background: rowIndex === 0 ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                          color: 'var(--text-primary)',
                          fontWeight: rowIndex === 0 ? 600 : 400,
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 预览区 */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
          }}
        >
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Markdown 预览
          </div>
          <pre
            style={{
              margin: 0,
              padding: '8px',
              background: 'var(--bg-primary)',
              borderRadius: '4px',
              fontSize: '11px',
              overflow: 'auto',
              maxHeight: '100px',
            }}
          >
            {generateMarkdown() || '(空表格)'}
          </pre>
        </div>

        {/* 底部操作栏 */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '8px',
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px',
              color: 'var(--text-primary)',
            }}
          >
            取消
          </button>
          <button
            onClick={handleInsert}
            style={{
              padding: '8px 16px',
              background: 'var(--accent-color)',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            插入表格
          </button>
        </div>
      </div>
    </div>
  );
}