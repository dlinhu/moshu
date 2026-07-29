export interface Document {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  createdAt: number;
  updatedAt: number;
  isDraft: boolean;
  sortOrder: number;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  sortOrder: number;
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  content: string;
  createdAt: number;
}

export interface Settings {
  key: string;
  value: unknown;
}

// 代码片段
export interface Snippet {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: number;
  updatedAt: number;
}

// 图片上传记录
export interface ImageUpload {
  id: string;
  url: string;
  filename: string;
  size: number;
  uploadedAt: number;
}

export type EditorMode = 'split' | 'wysiwyg' | 'edit-only' | 'preview-only';

export type DiffMode = 'text' | 'visual';

export type Theme = 'light' | 'dark' | 'github-light' | 'github-dark' | 'notion' | 'bear' | 'obsidian';

export type ExportFormat = 'md' | 'html' | 'pdf';

export interface Tab {
  documentId: string;
  isDirty: boolean;
}

export interface DiffResult {
  value: string;
  added?: boolean;
  removed?: boolean;
  count?: number;
}