import request from './request';
import type { PaginatedData, ArtworkDto } from '@/shared/types';
import type { CanvasData } from '@/shared/types';

export const getMyArtworksPaginated = async (
  page: number,
  pageSize: number,
): Promise<PaginatedData<ArtworkDto>> => {
  const data = await request.get<PaginatedData<ArtworkDto>, PaginatedData<ArtworkDto>>(
    '/artworks/my',
    {
      params: { page, pageSize },
    },
  );
  return data;
};

export const getArtworkDetail = (id: string): Promise<ArtworkDto> => {
  return request.get<ArtworkDto, ArtworkDto>(`/artworks/${id}`);
};

export const createArtwork = (payload: {
  title: string;
  canvasData: CanvasData;
  thumbnail?: string;
}): Promise<ArtworkDto> => {
  return request.post<typeof payload, ArtworkDto>('/artworks', payload);
};

export const updateArtwork = (
  id: string,
  payload: {
    title?: string;
    canvasData?: CanvasData;
    thumbnail?: string;
  },
): Promise<ArtworkDto> => {
  return request.post<typeof payload, ArtworkDto>(`/artworks/${id}`, payload);
};

export const deleteArtwork = (id: string): Promise<void> => {
  return request.delete<void, void>(`/artworks/${id}`);
};

// 复制作品
export const duplicateArtwork = (id: string): Promise<ArtworkDto> => {
  return request.post<void, ArtworkDto>(`/artworks/${id}/duplicate`);
};

// 上线作品
export const publishArtwork = (id: string): Promise<{ publishUrl: string; shortCode: string }> => {
  return request.post<void, { publishUrl: string; shortCode: string }>(`/artworks/${id}/publish`);
};

// 下线作品
export const unpublishArtwork = (id: string): Promise<void> => {
  return request.delete<void, void>(`/artworks/${id}/publish`);
};
