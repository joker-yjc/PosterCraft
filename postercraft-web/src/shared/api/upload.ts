import request from './request';

interface UploadResponse {
  url: string;
  filename: string;
}

/**
 * 上传文件
 * @param file 文件对象
 */
export const uploadFile = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  // 注意：axios 会自动设置 Content-Type: multipart/form-data
  const res = await request.post<FormData, UploadResponse>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  // 这里的 res 已经被拦截器解包，直接是 UploadResponse 业务数据
  return res;
};
