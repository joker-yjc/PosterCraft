import { useState, useEffect } from 'react';
import { getPublishedArtwork } from '@/shared/services/publishService';
import { submitForm } from '@/shared/services/formSubmissionService';
import type { PublishedArtwork, CanvasData } from '@/shared/types';

interface UsePublishedPageResult {
  artwork: (PublishedArtwork & { canvasData: CanvasData }) | null;
  loading: boolean;
  error: Error | null;
  submitting: boolean;
  handleFormSubmit: (formData: Record<string, string>) => Promise<void>;
  retry: () => void;
}

/**
 * 发布页面数据加载 Hook
 * 封装数据获取、表单提交等通用逻辑
 */
export const usePublishedPage = (publishUrl?: string): UsePublishedPageResult => {
  const [artwork, setArtwork] = useState<(PublishedArtwork & { canvasData: CanvasData }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // 加载页面数据
  const loadPage = async () => {
    if (!publishUrl) {
      setError(new Error('缺少发布链接'));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getPublishedArtwork(publishUrl);
      setArtwork(data);
    } catch (err) {
      console.error('Failed to load published page:', err);
      setError(err instanceof Error ? err : new Error('加载失败'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publishUrl]);

  // 处理表单提交
  const handleFormSubmit = async (formData: Record<string, string>) => {
    if (!publishUrl) return;
    setSubmitting(true);
    try {
      await submitForm(publishUrl, formData);
    } catch (err) {
      console.error('表单提交失败:', err);
      throw err; // 抛出错误，让调用方处理
    } finally {
      setSubmitting(false);
    }
  };

  // 重试加载
  const retry = () => {
    loadPage();
  };

  return {
    artwork,
    loading,
    error,
    submitting,
    handleFormSubmit,
    retry,
  };
};
