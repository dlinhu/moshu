import type { Document, Folder, DocumentVersion, EditorMode, DiffMode, Theme, ExportFormat, DiffResult } from '../types';

describe('类型定义', () => {
  it('Document 接口应该具有所有必需字段', () => {
    const doc: Document = {
      id: '1',
      title: '测试文档',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    expect(doc.id).toBe('1');
    expect(doc.title).toBe('测试文档');
    expect(doc.content).toBe('# Hello');
    expect(doc.folderId).toBeNull();
    expect(typeof doc.createdAt).toBe('number');
    expect(typeof doc.updatedAt).toBe('number');
    expect(doc.isDraft).toBe(false);
    expect(doc.sortOrder).toBe(0);
  });

  it('Folder 接口应该具有所有必需字段', () => {
    const folder: Folder = {
      id: '1',
      name: '测试文件夹',
      parentId: null,
      sortOrder: 0,
    };
    expect(folder.id).toBe('1');
    expect(folder.name).toBe('测试文件夹');
    expect(folder.parentId).toBeNull();
    expect(folder.sortOrder).toBe(0);
  });

  it('DocumentVersion 接口应该具有所有必需字段', () => {
    const version: DocumentVersion = {
      id: '1',
      documentId: 'doc-1',
      content: '# v1',
      createdAt: Date.now(),
    };
    expect(version.id).toBe('1');
    expect(version.documentId).toBe('doc-1');
    expect(version.content).toBe('# v1');
    expect(typeof version.createdAt).toBe('number');
  });

  it('EditorMode 应该是有效的联合类型', () => {
    const modes: EditorMode[] = ['split', 'wysiwyg', 'edit-only', 'preview-only'];
    expect(modes).toHaveLength(4);
    expect(modes).toContain('split');
    expect(modes).toContain('wysiwyg');
    expect(modes).toContain('edit-only');
    expect(modes).toContain('preview-only');
  });

  it('DiffMode 应该是有效的联合类型', () => {
    const modes: DiffMode[] = ['unified', 'split'];
    expect(modes).toHaveLength(2);
    expect(modes).toContain('unified');
    expect(modes).toContain('split');
  });

  it('Theme 应该是有效的联合类型', () => {
    const themes: Theme[] = ['light', 'dark'];
    expect(themes).toHaveLength(2);
    expect(themes).toContain('light');
    expect(themes).toContain('dark');
  });

  it('ExportFormat 应该是有效的联合类型', () => {
    const formats: ExportFormat[] = ['md', 'html', 'pdf'];
    expect(formats).toHaveLength(3);
    expect(formats).toContain('md');
    expect(formats).toContain('html');
    expect(formats).toContain('pdf');
  });

  it('DiffResult 应该具有可选字段和必需字段', () => {
    const result: DiffResult = {
      added: true,
      removed: false,
      value: 'test',
      count: 1,
    };
    expect(result.added).toBe(true);
    expect(result.removed).toBe(false);
    expect(result.value).toBe('test');
    expect(result.count).toBe(1);
  });

  it('DiffResult 的 added 和 removed 可以为 undefined', () => {
    const result: DiffResult = {
      value: 'text only',
    };
    expect(result.value).toBe('text only');
    expect(result.added).toBeUndefined();
  });
});
