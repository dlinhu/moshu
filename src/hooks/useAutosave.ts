import { useEffect, useRef } from 'react';
import { useDocStore } from '../store/docStore';
import { updateDocument as dbUpdateDocument } from '../db';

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
            await dbUpdateDocument(doc.id, { content: doc.content, updatedAt: Date.now() });
          } catch {
            // 首次保存用 create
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