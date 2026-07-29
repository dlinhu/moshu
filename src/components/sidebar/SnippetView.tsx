import { useState, useEffect } from 'react';
import type { Snippet } from '../../types';
import {
  getAllSnippets,
  createSnippet,
  updateSnippet,
  deleteSnippet,
} from '../../db';

interface SnippetViewProps {
  onInsert: (content: string) => void;
}

export function SnippetView({ onInsert }: SnippetViewProps) {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState<Snippet | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('默认');

  // 加载片段
  useEffect(() => {
    loadSnippets();
  }, []);

  const loadSnippets = async () => {
    const data = await getAllSnippets();
    setSnippets(data);
  };

  // 添加片段
  const handleAddSnippet = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const snippet: Snippet = {
      id: crypto.randomUUID(),
      title: newTitle.trim(),
      content: newContent.trim(),
      category: newCategory,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await createSnippet(snippet);
    await loadSnippets();
    setShowAddDialog(false);
    setNewTitle('');
    setNewContent('');
    setNewCategory('默认');
  };

  // 更新片段
  const handleUpdateSnippet = async () => {
    if (!editingSnippet) return;
    await updateSnippet(editingSnippet.id, {
      title: newTitle.trim(),
      content: newContent.trim(),
      category: newCategory,
    });
    await loadSnippets();
    setEditingSnippet(null);
    setNewTitle('');
    setNewContent('');
    setNewCategory('默认');
  };

  // 删除片段
  const handleDeleteSnippet = async (id: string) => {
    if (!confirm('确定要删除这个片段吗？')) return;
    await deleteSnippet(id);
    await loadSnippets();
  };

  // 获取所有分类
  const categories = [...new Set(snippets.map((s) => s.category))];

  // 过滤片段
  const filteredSnippets = snippets.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 按分类分组
  const groupedSnippets = categories.reduce((acc, cat) => {
    acc[cat] = filteredSnippets.filter((s) => s.category === cat);
    return acc;
  }, {} as Record<string, Snippet[]>);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* 搜索栏 */}
      <div style={{ padding: '8px', borderBottom: '1px solid var(--border-color)' }}>
        <input
          type="text"
          placeholder="搜索片段..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            fontSize: '13px',
          }}
        />
      </div>

      {/* 添加按钮 */}
      <div style={{ padding: '8px' }}>
        <button
          onClick={() => setShowAddDialog(true)}
          style={{
            width: '100%',
            padding: '8px',
            background: 'var(--accent-color)',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '13px',
          }}
        >
          + 添加片段
        </button>
      </div>

      {/* 片段列表 */}
      <div style={{ flex: 1, overflow: 'auto', padding: '8px' }}>
        {Object.entries(groupedSnippets).map(([category, items]) =>
          items.length > 0 ? (
            <div key={category} style={{ marginBottom: '12px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                }}
              >
                {category}
              </div>
              {items.map((snippet) => (
                <div
                  key={snippet.id}
                  style={{
                    padding: '8px',
                    marginBottom: '4px',
                    background: 'var(--bg-secondary)',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div
                    onClick={() => onInsert(snippet.content)}
                    style={{ flex: 1 }}
                  >
                    <div style={{ fontWeight: 500, fontSize: '13px' }}>
                      {snippet.title}
                    </div>
                    <div
                      style={{
                        fontSize: '11px',
                        color: 'var(--text-secondary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '180px',
                      }}
                    >
                      {snippet.content.substring(0, 50)}...
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingSnippet(snippet);
                        setNewTitle(snippet.title);
                        setNewContent(snippet.content);
                        setNewCategory(snippet.category);
                      }}
                      style={{
                        padding: '2px 6px',
                        fontSize: '11px',
                        background: 'transparent',
                        border: '1px solid var(--border-color)',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      编辑
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSnippet(snippet.id);
                      }}
                      style={{
                        padding: '2px 6px',
                        fontSize: '11px',
                        background: 'transparent',
                        border: '1px solid var(--danger-color)',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        color: 'var(--danger-color)',
                      }}
                    >
                      删除
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null
        )}
        {filteredSnippets.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              color: 'var(--text-secondary)',
              padding: '20px',
            }}
          >
            暂无片段
          </div>
        )}
      </div>

      {/* 添加/编辑对话框 */}
      {(showAddDialog || editingSnippet) && (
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
          onClick={() => {
            setShowAddDialog(false);
            setEditingSnippet(null);
          }}
        >
          <div
            style={{
              background: 'var(--bg-primary)',
              padding: '20px',
              borderRadius: '8px',
              width: '400px',
              maxWidth: '90vw',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: '16px' }}>
              {editingSnippet ? '编辑片段' : '添加片段'}
            </h3>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px' }}>
                标题
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px' }}>
                分类
              </label>
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px' }}>
                内容
              </label>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={6}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  resize: 'vertical',
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowAddDialog(false);
                  setEditingSnippet(null);
                }}
                style={{
                  padding: '8px 16px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                取消
              </button>
              <button
                onClick={editingSnippet ? handleUpdateSnippet : handleAddSnippet}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '4px',
                  background: 'var(--accent-color)',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                {editingSnippet ? '更新' : '添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}