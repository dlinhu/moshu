import { useEffect } from 'react';
import { useDocStore } from '../store/docStore';
import { useUIStore } from '../store/uiStore';
import { importMarkdownFiles } from '../utils/import';
import { updateDocument } from '../db';

interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  action: () => void;
}

export function useKeyboardShortcuts() {
  const { documents, activeTabId, addDocument, openTab } = useDocStore();
  const { toggleSidebar, setTheme, theme, toggleReadingMode } = useUIStore();

  const activeDoc = documents.find((d) => d.id === activeTabId);

  useEffect(() => {
    const shortcuts: KeyboardShortcut[] = [
      // 文件操作
      {
        key: 'n',
        ctrl: true,
        action: () => {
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
        },
      },
      {
        key: 'o',
        ctrl: true,
        action: async () => {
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
        },
      },
      {
        key: 's',
        ctrl: true,
        action: async () => {
          if (!activeDoc) return;
          try {
            await updateDocument(activeDoc.id, { content: activeDoc.content });
            useDocStore.getState().updateDocument(activeDoc.id, { isDraft: false });
          } catch (error) {
            console.error('Failed to save:', error);
          }
        },
      },
      {
        key: 's',
        ctrl: true,
        shift: true,
        action: () => {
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
        },
      },
      {
        key: 'e',
        ctrl: true,
        shift: true,
        action: () => {
          window.dispatchEvent(new CustomEvent('open-export-dialog'));
        },
      },
      // 编辑操作
      {
        key: 'z',
        ctrl: true,
        action: () => {
          window.dispatchEvent(new CustomEvent('editor-undo'));
        },
      },
      {
        key: 'y',
        ctrl: true,
        action: () => {
          window.dispatchEvent(new CustomEvent('editor-redo'));
        },
      },
      // 视图操作
      {
        key: 'b',
        ctrl: true,
        action: () => {
          toggleSidebar();
        },
      },
      {
        key: 't',
        ctrl: true,
        shift: true,
        action: () => {
          setTheme(theme === 'light' ? 'dark' : 'light');
        },
      },
      // 搜索
      {
        key: 'f',
        ctrl: true,
        shift: true,
        action: () => {
          window.dispatchEvent(new CustomEvent('toggle-search-panel'));
        },
      },
      // 快捷键面板
      {
        key: '/',
        ctrl: true,
        action: () => {
          window.dispatchEvent(new CustomEvent('toggle-shortcut-panel'));
        },
      },
      // 阅读模式
      {
        key: 'r',
        ctrl: true,
        shift: true,
        action: () => {
          toggleReadingMode();
        },
      },
    ];

    const handleKeyDown = (e: KeyboardEvent) => {
      // 忽略在输入框中的快捷键（除非是特定的全局快捷键）
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      for (const shortcut of shortcuts) {
        const ctrlMatch = shortcut.ctrl ? (e.ctrlKey || e.metaKey) : !e.ctrlKey && !e.metaKey;
        const shiftMatch = shortcut.shift ? e.shiftKey : !e.shiftKey;
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();

        if (ctrlMatch && shiftMatch && keyMatch) {
          // 在输入框中时，只允许特定的快捷键
          if (isInput && !['s', 'o', 'n'].includes(shortcut.key.toLowerCase())) {
            continue;
          }
          e.preventDefault();
          shortcut.action();
          return;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, addDocument, openTab, toggleSidebar, setTheme, theme, toggleReadingMode]);
}