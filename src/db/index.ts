import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';
import type { Document, Folder, DocumentVersion, Settings } from '../types';

interface MDEditorDB extends DBSchema {
  documents: {
    key: string;
    value: Document;
    indexes: {
      'by-folderId': string;
      'by-updatedAt': number;
    };
  };
  folders: {
    key: string;
    value: Folder;
    indexes: {
      'by-parentId': string;
    };
  };
  versions: {
    key: string;
    value: DocumentVersion;
    indexes: {
      'by-documentId': string;
    };
  };
  settings: {
    key: string;
    value: Settings;
  };
}

let dbInstance: IDBPDatabase<MDEditorDB> | null = null;

export async function initDB(): Promise<IDBPDatabase<MDEditorDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<MDEditorDB>('md-editor-db', 1, {
    upgrade(db) {
      const docStore = db.createObjectStore('documents', { keyPath: 'id' });
      docStore.createIndex('by-folderId', 'folderId');
      docStore.createIndex('by-updatedAt', 'updatedAt');

      const folderStore = db.createObjectStore('folders', { keyPath: 'id' });
      folderStore.createIndex('by-parentId', 'parentId');

      const versionStore = db.createObjectStore('versions', { keyPath: 'id' });
      versionStore.createIndex('by-documentId', 'documentId');

      db.createObjectStore('settings', { keyPath: 'key' });
    },
  });

  return dbInstance;
}

export function getDB(): IDBPDatabase<MDEditorDB> {
  if (!dbInstance) throw new Error('Database not initialized. Call initDB() first.');
  return dbInstance;
}

export function resetDB(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

// ── Document CRUD ──

export async function createDocument(doc: Document): Promise<void> {
  const db = getDB();
  await db.add('documents', doc);
}

export async function getDocument(id: string): Promise<Document | undefined> {
  const db = getDB();
  return db.get('documents', id);
}

export async function updateDocument(
  id: string,
  changes: Partial<Document>
): Promise<void> {
  const db = getDB();
  const existing = await db.get('documents', id);
  if (!existing) throw new Error(`Document ${id} not found`);
  const updated = { ...existing, ...changes, updatedAt: Date.now() };
  await db.put('documents', updated);
}

export async function deleteDocument(id: string): Promise<void> {
  const db = getDB();
  await db.delete('documents', id);
}

export async function getAllDocuments(): Promise<Document[]> {
  const db = getDB();
  return db.getAll('documents');
}

export async function getDocumentsByFolder(folderId: string): Promise<Document[]> {
  const db = getDB();
  return db.getAllFromIndex('documents', 'by-folderId', folderId);
}

// ── Folder CRUD ──

export async function createFolder(folder: Folder): Promise<void> {
  const db = getDB();
  await db.add('folders', folder);
}

export async function getFolder(id: string): Promise<Folder | undefined> {
  const db = getDB();
  return db.get('folders', id);
}

export async function updateFolder(
  id: string,
  changes: Partial<Folder>
): Promise<void> {
  const db = getDB();
  const existing = await db.get('folders', id);
  if (!existing) throw new Error(`Folder ${id} not found`);
  await db.put('folders', { ...existing, ...changes });
}

export async function deleteFolder(id: string): Promise<void> {
  const db = getDB();
  await db.delete('folders', id);
}

export async function getAllFolders(): Promise<Folder[]> {
  const db = getDB();
  return db.getAll('folders');
}

export async function getFoldersByParent(parentId: string | null): Promise<Folder[]> {
  const db = getDB();
  return db.getAllFromIndex('folders', 'by-parentId', parentId);
}

// ── Version CRUD ──

export async function saveVersion(version: DocumentVersion): Promise<void> {
  const db = getDB();
  await db.add('versions', version);
}

export async function getVersions(documentId: string): Promise<DocumentVersion[]> {
  const db = getDB();
  return db.getAllFromIndex('versions', 'by-documentId', documentId);
}

// ── Settings CRUD ──

export async function getSetting(key: string): Promise<unknown> {
  const db = getDB();
  const entry = await db.get('settings', key);
  return entry?.value;
}

export async function setSetting(key: string, value: unknown): Promise<void> {
  const db = getDB();
  await db.put('settings', { key, value });
}