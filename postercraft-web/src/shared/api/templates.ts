import request from './request';
import type { Template, CanvasData, PaginatedData, TemplateCategory } from '@/shared/types';

export const getMyTemplatesPaginated = async (
  page: number,
  pageSize: number,
  params?: { category?: TemplateCategory; searchText?: string }
): Promise<PaginatedData<Template>> => {
  const data = await request.get<PaginatedData<Template>, PaginatedData<Template>>('/templates/my', {
    params: {
      page,
      pageSize,
      category: params?.category,
      keyword: params?.searchText,
    },
  });
  return data;
};

export const getPublicTemplatesPaginated = async (
  page: number,
  pageSize: number,
  params?: { category?: TemplateCategory; searchText?: string }
): Promise<PaginatedData<Template>> => {
  const data = await request.get<PaginatedData<Template>, PaginatedData<Template>>('/templates', {
    params: {
      page,
      pageSize,
      category: params?.category,
      keyword: params?.searchText,
    },
  });
  return data;
};

export const getTemplate = async (id: string): Promise<Template> => {
  return request.get(`/templates/${id}`);
};

export const createTemplate = async (
  canvasData: CanvasData,
  config: {
    title: string;
    description?: string;
    category: TemplateCategory;
    tags?: string[];
    thumbnail?: string;
    isPublic?: boolean;
  }
): Promise<Template> => {
  return request.post('/templates', {
    ...config,
    canvasData,
  });
};

export const updateTemplate = async (
  id: string,
  updates: Partial<
    Pick<
      Template,
      'title' | 'description' | 'category' | 'canvasData' | 'tags' | 'thumbnail' | 'isPublic'
    >
  >
): Promise<Template> => {
  return request.patch(`/templates/${id}`, updates);
};

export const deleteTemplate = async (id: string): Promise<void> => {
  return request.delete(`/templates/${id}`);
};

export const publishTemplate = async (id: string): Promise<Template> => {
  return request.patch(`/templates/${id}`, { isPublic: true });
};

export const unpublishTemplate = async (id: string): Promise<Template> => {
  return request.patch(`/templates/${id}`, { isPublic: false });
};

export const useTemplate = async (templateId: string): Promise<{ artworkId: string }> => {
  return request.post(`/templates/${templateId}/use`);
};

export const duplicateTemplate = async (templateId: string): Promise<Template> => {
  return request.post(`/templates/${templateId}/duplicate`);
};

