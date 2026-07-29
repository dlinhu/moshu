import { describe, it, expect, beforeEach } from 'vitest';
import {
  initDB,
  getDB,
  resetDB,
  createDocument,
  getDocument,
  updateDocument,
  deleteDocument,
  getAllDocuments,
  getDocumentsByFolder,
  createFolder,
  getAllFolders,
  getFoldersByParent,
  saveVersion,
  getVersions,
  getSetting,
  setSetting,
} from '../db/index';
import type { Document, DocumentVersion } from '../types';

beforeEach(async () => {
  // 重置 IndexedDB: 删除旧数据库
  const dbs = await indexedDB.databases();
  for (const db of dbs) {
    if (db.name) indexedDB.deleteDatabase(db.name);
  }
  resetDB();
});

describe('initDB', () => {
  it('should create database with correct object stores', async () => {
    await initDB();
    const db = getDB();
    const storeNames = Array.from(db.objectStoreNames);
    expect(storeNames).toContain('documents');
    expect(storeNames).toContain('folders');
    expect(storeNames).toContain('versions');
    expect(storeNames).toContain('settings');
  });

  it('should not throw on repeated init', async () => {
    await initDB();
    await initDB();
    // 不应抛出异常
  });
});

describe('document CRUD', () => {
  beforeEach(async () => {
    await initDB();
  });

  it('should create and get a document', async () => {
    const doc: Document = {
      id: 'doc-1',
      title: 'Test Doc',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    await createDocument(doc);
    const result = await getDocument('doc-1');
    expect(result).toEqual(doc);
  });

  it('should update a document', async () => {
    const doc: Document = {
      id: 'doc-2',
      title: 'Test Doc',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    await createDocument(doc);
    await updateDocument('doc-2', { title: 'Updated Title' });
    const result = await getDocument('doc-2');
    expect(result!.title).toBe('Updated Title');
  });

  it('should delete a document', async () => {
    const doc: Document = {
      id: 'doc-3',
      title: 'Test Doc',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    await createDocument(doc);
    await deleteDocument('doc-3');
    const result = await getDocument('doc-3');
    expect(result).toBeUndefined();
  });

  it('should get all documents', async () => {
    const doc: Document = {
      id: 'doc-4',
      title: 'Test Doc',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    await createDocument(doc);
    await createDocument({ ...doc, id: 'doc-5', title: 'Doc 2' });
    const docs = await getAllDocuments();
    expect(docs).toHaveLength(2);
  });

  it('should get documents by folder', async () => {
    const doc: Document = {
      id: 'doc-6',
      title: 'Test Doc',
      content: '# Hello',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    };
    await createDocument(doc);
    await createDocument({ ...doc, id: 'doc-7', folderId: 'folder-1' });
    const docs = await getDocumentsByFolder('folder-1');
    expect(docs).toHaveLength(1);
    expect(docs[0].id).toBe('doc-7');
  });
});

describe('folder CRUD', () => {
  beforeEach(async () => {
    await initDB();
  });

  it('should create and list folders', async () => {
    await createFolder({ id: 'f1', name: 'Docs', parentId: null, sortOrder: 0 });
    await createFolder({ id: 'f2', name: 'Sub', parentId: 'f1', sortOrder: 0 });
    const all = await getAllFolders();
    expect(all).toHaveLength(2);
  });

  it('should get folders by parent', async () => {
    await createFolder({ id: 'f1', name: 'Docs', parentId: null, sortOrder: 0 });
    await createFolder({ id: 'f2', name: 'Sub', parentId: 'f1', sortOrder: 0 });
    const children = await getFoldersByParent('f1');
    expect(children).toHaveLength(1);
    expect(children[0].id).toBe('f2');
  });
});

describe('version storage', () => {
  beforeEach(async () => {
    await initDB();
  });

  it('should save and retrieve versions', async () => {
    const v1: DocumentVersion = {
      id: 'v1',
      documentId: 'doc-1',
      content: '# Version 1',
      createdAt: Date.now(),
    };
    await saveVersion(v1);
    const versions = await getVersions('doc-1');
    expect(versions).toHaveLength(1);
    expect(versions[0].content).toBe('# Version 1');
  });
});

describe('settings', () => {
  beforeEach(async () => {
    await initDB();
  });

  it('should save and load settings', async () => {
    await setSetting('theme', 'dark');
    const value = await getSetting('theme');
    expect(value).toBe('dark');
  });
});