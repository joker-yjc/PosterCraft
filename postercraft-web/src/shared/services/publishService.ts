import request from '@/shared/api/request';
import type { PublishConfig, PublishedArtwork, CanvasData } from '@/shared/types';
import { getPublishedArtwork as getPublishedArtworkApi } from '@/shared/api/publish';

/**
 * 从编辑器保存作品（草稿状态，不上线）
 */
export const saveArtworkFromEditor = async (
  canvasData: CanvasData,
  config: { title: string },
  artworkId?: string
): Promise<{ id: string }> => {
  const payload = {
    title: config.title,
    canvasData,
  };

  if (artworkId) {
    // 更新现有作品
    return request.post(`/artworks/${artworkId}`, payload);
  } else {
    // 创建新作品（草稿状态）
    return request.post('/artworks', payload);
  }
};

/**
 * 旧的发布函数（保留兼容，但不推荐使用）
 * @deprecated 请使用 saveArtworkFromEditor 保存作品，然后在"我的作品"页面上线
 */
export const publishArtwork = async (
  canvasData: CanvasData,
  config: PublishConfig,
  artworkId?: string
): Promise<PublishedArtwork> => {
  const payload = {
    title: config.title,
    canvasData,
  };

  const artworkResponse = artworkId
    ? await request.post<typeof payload, { id: string }>(`/artworks/${artworkId}`, payload)
    : await request.post<typeof payload, { id: string }>('/artworks', payload);

  const artworkIdToUse = artworkResponse.id;

  const publishResult = await request.post<undefined, { publishUrl?: string; shortCode?: string }>(
    `/artworks/${artworkIdToUse}/publish`,
    undefined
  );

  const shortCode = publishResult.shortCode || publishResult.publishUrl || '';
  const url = `${window.location.origin}/p/${shortCode}`;
  const now = new Date().toISOString();

  return {
    id: shortCode,
    title: config.title,
    description: config.description,
    category: config.category,
    tags: config.tags,
    isPublic: config.isPublic,
    allowCopy: config.allowCopy,
    publishUrl: url,
    qrCodeUrl: url,
    viewCount: 0,
    copyCount: 0,
    publishTime: now,
    updateTime: now,
    status: 'published',
  };
};

export const getPublishedArtwork = (
  code: string
): Promise<PublishedArtwork & { canvasData: CanvasData }> => {
  return getPublishedArtworkApi(code);
};
