import { useEffect, useRef } from 'react';
import { useDocStore } from '../store/docStore';
import {
  updateDocument as dbUpdateDocument,
  createDocument as dbCreateDocument,
  getDocument as dbGetDocument,
} from '../db';

export function useAutosave() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const documents = useDocStore((s) => s.documents);
  const tabs = useDocStore((s) => s.tabs);
  const prevDocs = useRef(documents);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      for (const doc of documents) {
        const prev = prevDocs.current.find((d) => d.id === doc.id);
        if (!prev || prev.content !== doc.content) {
          try {
            // 先检查文档是否存在于数据库中
            const existing = await dbGetDocument(doc.id);
            if (existing) {
              // 文档存在，执行更新
              await dbUpdateDocument(doc.id, { content: doc.content, updatedAt: Date.now() });
            } else {
              // 文档不存在，执行创建
              await dbCreateDocument(doc);
            }
          } catch (err) {
            console.error('自动保存失败:', err);
          }
        }
      }
      // 清除 dirty 标记
      for (const tab of tabs) {
        if (tab.isDirty) {
          useDocStore.getState().markTabDirty(tab.documentId, false);
        }
      }
      prevDocs.current = documents;
    }, 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [documents, tabs]);
}