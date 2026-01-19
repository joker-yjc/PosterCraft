import request from './request';
import type { FormSubmission, PaginatedData } from '@/shared/types';

export const getFormSubmissionsPaginated = async (
  artworkId: string,
  page: number,
  pageSize: number
): Promise<PaginatedData<FormSubmission>> => {
  const data = await request.get<PaginatedData<FormSubmission>, PaginatedData<FormSubmission>>(
    `/forms/artworks/${artworkId}/submissions`,
    {
      params: {
        page,
        pageSize,
      },
    }
  );

  return data;
};

export const submitForm = (
  publishCode: string,
  formData: Record<string, string>
): Promise<FormSubmission> => {
  return request.post(`/forms/submit/${publishCode}`, formData);
};

export const deleteFormSubmission = (id: string): Promise<void> => {
  return request.delete(`/forms/submissions/${id}`);
};

export const batchDeleteFormSubmissions = (
  ids: string[]
): Promise<{ deletedCount: number }> => {
  return request.post('/forms/submissions/batch-delete', { ids });
};

