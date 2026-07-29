import { useState } from 'react';
import { MenuDropdown } from './MenuDropdown';
import { MenuItem } from './MenuItem';
import { Toolbar } from './Toolbar';
import { useDocStore } from '../../store/docStore';
import { useUIStore } from '../../store/uiStore';
import { importMarkdownFiles } from '../../utils/import';
import { updateDocument } from '../../db';
import { ExportDialog } from '../dialogs/ExportDialog';

export function MenuBar() {
  const [showExportDialog, setShowExportDialog] = useState(false);
  const { documents, activeTabId, addDocument, openTab } = useDocStore();
  const { toggleSidebar, setTheme, theme } = useUIStore();

  const activeDoc = documents.find((d) => d.id === activeTabId);

  const handleNew = () => {
    const newDoc = {
      id: crypto.randomUUID(),
      title: '新文档',
      content: '',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: true,
      sortOrder: Date.now(),
    };
    addDocument(newDoc);
    openTab(newDoc.id);
  };

  const handleOpen = async () => {
    try {
      const files = await importMarkdownFiles();
      for (const file of files) {
        const newDoc = {
          id: crypto.randomUUID(),
          title: file.name.replace(/\.md$/i, ''),
          content: file.content,
          folderId: null,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          isDraft: false,
          sortOrder: Date.now(),
        };
        addDocument(newDoc);
        openTab(newDoc.id);
      }
    } catch (error) {
      console.error('Failed to open files:', error);
    }
  };

  const handleSave = async () => {
    if (!activeDoc) return;
    try {
      await updateDocument(activeDoc.id, { content: activeDoc.content });
      useDocStore.getState().updateDocument(activeDoc.id, { isDraft: false });
    } catch (error) {
      console.error('Failed to save:', error);
    }
  };

  const handleSaveAs = () => {
    if (!activeDoc) return;
    const blob = new Blob([activeDoc.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDoc.title}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExport = () => {
    setShowExportDialog(true);
  };

  const handleUndo = () => {
    window.dispatchEvent(new CustomEvent('editor-undo'));
  };

  const handleRedo = () => {
    window.dispatchEvent(new CustomEvent('editor-redo'));
  };

  const handleToggleSidebar = () => {
    toggleSidebar();
  };

  const handleToggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <>
      <div className="menu-bar">
        <div className="menu-bar-left">
          <MenuDropdown label="文件">
            <MenuItem label="新建" shortcut="Ctrl+N" onClick={handleNew} />
            <MenuItem label="打开" shortcut="Ctrl+O" onClick={handleOpen} />
            <MenuItem label="保存" shortcut="Ctrl+S" onClick={handleSave} />
            <MenuItem label="另存为" shortcut="Ctrl+Shift+S" onClick={handleSaveAs} />
            <MenuItem label="导出" shortcut="Ctrl+Shift+E" onClick={handleExport} />
          </MenuDropdown>
          <MenuDropdown label="编辑">
            <MenuItem label="撤销" shortcut="Ctrl+Z" onClick={handleUndo} />
            <MenuItem label="重做" shortcut="Ctrl+Y" onClick={handleRedo} />
            <MenuItem label="复制" shortcut="Ctrl+C" disabled />
            <MenuItem label="粘贴" shortcut="Ctrl+V" disabled />
            <MenuItem label="全选" shortcut="Ctrl+A" disabled />
          </MenuDropdown>
          <MenuDropdown label="视图">
            <MenuItem label="切换侧边栏" shortcut="Ctrl+B" onClick={handleToggleSidebar} />
            <MenuItem label="切换主题" shortcut="Ctrl+Shift+T" onClick={handleToggleTheme} />
          </MenuDropdown>
        </div>
        <Toolbar
          onNew={handleNew}
          onOpen={handleOpen}
          onSave={handleSave}
          onExport={handleExport}
        />
      </div>
      {showExportDialog && activeDoc && (
        <ExportDialog
          content={activeDoc.content}
          title={activeDoc.title}
          onClose={() => setShowExportDialog(false)}
        />
      )}
    </>
  );
}