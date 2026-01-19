import request from './request';
import type { PaginatedData } from '@/shared/types';

export interface Asset {
  id: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  userId: string;
  createdAt: string;
}

/**
 * 获取我的素材列表
 */
export const getMyAssets = async (
  page: number,
  pageSize: number
): Promise<PaginatedData<Asset>> => {
  // 调用后端「我的素材」列表接口，拦截器会解包出 data 部分
  const data = await request.get<{ list: Asset[]; total: number }, { list: Asset[]; total: number }>('/assets/my', {
    params: { page, pageSize },
  });

  // 后端当前只返回 list 和 total，这里补充 page 与 pageSize，适配 PaginatedData
  return {
    list: data.list,
    total: data.total,
    page,
    pageSize,
  };
};

/**
 * 上传素材
 */
export const uploadAsset = (file: File): Promise<Asset> => {
  const formData = new FormData();
  formData.append('file', file);

  return request.post('/assets', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

/**
 * 删除素材
 */
export const deleteAsset = (id: string): Promise<void> => {
  return request.delete(`/assets/${id}`);
};
