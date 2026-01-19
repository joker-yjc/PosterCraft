import request from './request';
import type { PublishedArtwork, CanvasData } from '@/shared/types';

export const getPublishedArtwork = (
  code: string
): Promise<PublishedArtwork & { canvasData: CanvasData }> => {
  return request.get(`/publish/${code}`);
};

