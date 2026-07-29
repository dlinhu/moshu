import { useState, useCallback } from 'react';
import type { ImageUpload } from '../types';
import { saveImageUpload } from '../db';

interface UploadProgress {
  file: File;
  progress: number;
  status: 'uploading' | 'done' | 'error';
  url?: string;
  error?: string;
}

interface UseImageUploadResult {
  uploads: UploadProgress[];
  uploadImage: (file: File) => Promise<string | null>;
  uploadFromClipboard: (items: DataTransferItemList) => Promise<string | null>;
}

/**
 * 图片上传Hook
 * 使用 sm.ms 图床API（免费）
 */
export function useImageUpload(): UseImageUploadResult {
  const [uploads, setUploads] = useState<UploadProgress[]>([]);

  // 上传单个图片
  const uploadImage = useCallback(async (file: File): Promise<string | null> => {
    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      console.error('不支持的文件类型:', file.type);
      return null;
    }

    // 限制文件大小 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.error('文件过大，最大支持5MB');
      return null;
    }

    const uploadId = crypto.randomUUID();

    // 添加到上传列表
    setUploads((prev) => [
      ...prev,
      { file, progress: 0, status: 'uploading' },
    ]);

    try {
      // 使用 FormData 上传
      const formData = new FormData();
      formData.append('smfile', file);

      // 使用 sm.ms 图床 API
      const response = await fetch('https://sm.ms/api/v2/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        const url = result.data.url;

        // 保存上传记录
        const uploadRecord: ImageUpload = {
          id: uploadId,
          url,
          filename: file.name,
          size: file.size,
          uploadedAt: Date.now(),
        };
        await saveImageUpload(uploadRecord);

        // 更新状态
        setUploads((prev) =>
          prev.map((u) =>
            u.file === file ? { ...u, progress: 100, status: 'done', url } : u
          )
        );

        return url;
      } else {
        throw new Error(result.message || '上传失败');
      }
    } catch (error) {
      console.error('图片上传失败:', error);

      // 更新状态
      setUploads((prev) =>
        prev.map((u) =>
          u.file === file
            ? { ...u, status: 'error', error: String(error) }
            : u
        )
      );

      return null;
    }
  }, []);

  // 从剪贴板上传
  const uploadFromClipboard = useCallback(
    async (items: DataTransferItemList): Promise<string | null> => {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            return uploadImage(file);
          }
        }
      }
      return null;
    },
    [uploadImage]
  );

  return {
    uploads,
    uploadImage,
    uploadFromClipboard,
  };
}