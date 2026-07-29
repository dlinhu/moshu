import { useEffect, useRef } from 'react';
import { useDocStore } from '../store/docStore';
import { saveVersion } from '../db';

/**
 * 自动保存版本hook
 * 编辑暂停60秒后自动保存版本
 */
export function useAutoVersion() {
  const documents = useDocStore((s) => s.documents);
  const activeTabId = useDocStore((s) => s.activeTabId);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastContentRef = useRef<string>('');
  const lastSaveTimeRef = useRef<number>(0);

  const activeDoc = documents.find((d) => d.id === activeTabId);

  useEffect(() => {
    if (!activeDoc) return;

    // 内容变化时重置计时器
    if (activeDoc.content !== lastContentRef.current) {
      lastContentRef.current = activeDoc.content;

      // 清除之前的计时器
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      // 设置新的计时器，60秒后自动保存
      timerRef.current = setTimeout(async () => {
        // 距离上次保存至少60秒
        const now = Date.now();
        if (now - lastSaveTimeRef.current >= 60000) {
          try {
            const version = {
              id: crypto.randomUUID(),
              documentId: activeDoc.id,
              content: activeDoc.content,
              createdAt: now,
            };
            await saveVersion(version);
            lastSaveTimeRef.current = now;
            console.log('自动保存版本成功');
          } catch (error) {
            console.error('自动保存版本失败:', error);
          }
        }
      }, 60000);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [activeDoc?.content, activeDoc?.id]);
}