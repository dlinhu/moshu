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

export type EditorMode = 'split' | 'wysiwyg' | 'edit-only' | 'preview-only';

export type DiffMode = 'unified' | 'split';

export type Theme = 'light' | 'dark';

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