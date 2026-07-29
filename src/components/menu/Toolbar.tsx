interface ToolbarProps {
  onNew: () => void;
  onOpen: () => void;
  onSave: () => void;
  onExport: () => void;
}

export function Toolbar({ onNew, onOpen, onSave, onExport }: ToolbarProps) {
  return (
    <div className="toolbar">
      <button
        className="toolbar-btn"
        onClick={onNew}
        title="新建文档 (Ctrl+N)"
        type="button"
      >
        📄
      </button>
      <button
        className="toolbar-btn"
        onClick={onOpen}
        title="打开文件 (Ctrl+O)"
        type="button"
      >
        📂
      </button>
      <button
        className="toolbar-btn"
        onClick={onSave}
        title="保存 (Ctrl+S)"
        type="button"
      >
        💾
      </button>
      <button
        className="toolbar-btn"
        onClick={onExport}
        title="导出 (Ctrl+Shift+E)"
        type="button"
      >
        📤
      </button>
    </div>
  );
}