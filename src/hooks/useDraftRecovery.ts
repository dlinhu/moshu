import { useState, useEffect } from 'react';
import { getAllDocuments } from '../db';

interface Draft {
  id: string;
  title: string;
  updatedAt: number;
}

export function useDraftRecovery(): {
  drafts: Draft[];
  clearDrafts: () => void;
} {
  const [drafts, setDrafts] = useState<Draft[]>([]);

  useEffect(() => {
    getAllDocuments().then((docs) => {
      const draftDocs = docs
        .filter((d) => d.isDraft)
        .map((d) => ({ id: d.id, title: d.title, updatedAt: d.updatedAt }));
      setDrafts(draftDocs);
    });
  }, []);

  return {
    drafts,
    clearDrafts: () => setDrafts([]),
  };
}