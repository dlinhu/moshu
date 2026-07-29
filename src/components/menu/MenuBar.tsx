import { useState } from 'react';
import { MenuDropdown } from './MenuDropdown';
import { MenuItem } from './MenuItem';
import { SubMenu } from './SubMenu';
import { Toolbar } from './Toolbar';
import { useDocStore } from '../../store/docStore';
import { useUIStore } from '../../store/uiStore';
import { importMarkdownFiles } from '../../utils/import';
import { saveVersion } from '../../db';
import { ExportDialog } from '../dialogs/ExportDialog';
import { VersionHistoryDialog } from '../dialogs/VersionHistoryDialog';
import { templates } from '../../data/templates';

export function MenuBar() {
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const { documents, activeTabId, addDocument, openTab, updateDocument } = useDocStore();
  const { toggleSidebar, setTheme } = useUIStore();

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

  // 从模板新建
  const handleNewFromTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    const newDoc = {
      id: crypto.randomUUID(),
      title: template?.name || '新文档',
      content: template?.content || '',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: true,
      sortOrder: Date.now(),
    };
    addDocument(newDoc);
    openTab(newDoc.id);
  };

  const templateMenuItems = templates.map((t) => ({
    label: t.name,
    onClick: () => handleNewFromTemplate(t.id),
  }));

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

  // 保存版本
  const handleSaveVersion = async () => {
    if (!activeDoc) return;
    const version = {
      id: crypto.randomUUID(),
      documentId: activeDoc.id,
      content: activeDoc.content,
      createdAt: Date.now(),
    };
    await saveVersion(version);
    alert('版本已保存');
  };

  // 恢复版本
  const handleRestoreVersion = (content: string) => {
    if (!activeDoc) return;
    updateDocument(activeDoc.id, { content });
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

  // 主题列表
  const themeItems = [
    { label: '浅色', onClick: () => setTheme('light') },
    { label: '深色', onClick: () => setTheme('dark') },
    { label: 'GitHub Light', onClick: () => setTheme('github-light') },
    { label: 'GitHub Dark', onClick: () => setTheme('github-dark') },
    { label: 'Notion', onClick: () => setTheme('notion') },
    { label: 'Bear', onClick: () => setTheme('bear') },
    { label: 'Obsidian', onClick: () => setTheme('obsidian') },
  ];

  return (
    <>
      <div className="menu-bar">
        <div className="menu-bar-left">
          <MenuDropdown label="文件">
            <MenuItem label="新建" shortcut="Ctrl+N" onClick={handleNew} />
            <SubMenu label="从模板新建" items={templateMenuItems} />
            <MenuItem label="打开" shortcut="Ctrl+O" onClick={handleOpen} />
            <MenuItem label="保存" shortcut="Ctrl+S" onClick={handleSave} />
            <MenuItem label="另存为" shortcut="Ctrl+Shift+S" onClick={handleSaveAs} />
            <MenuItem label="保存版本" onClick={handleSaveVersion} />
            <MenuItem label="版本历史" onClick={() => setShowVersionHistory(true)} />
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
            <SubMenu label="主题" items={themeItems} />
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
      {showVersionHistory && activeDoc && (
        <VersionHistoryDialog
          documentId={activeDoc.id}
          currentContent={activeDoc.content}
          onRestore={handleRestoreVersion}
          onClose={() => setShowVersionHistory(false)}
        />
      )}
    </>
  );
}