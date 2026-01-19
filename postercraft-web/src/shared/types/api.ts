// API 响应类型定义

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginatedData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type PaginatedResponse<T> = ApiResponse<PaginatedData<T>>;

// 用户相关类型
export interface User {
  id: string;
  email: string;
  nickname: string | null;
  avatar: string | null;
  storageUsed: number;
  createdAt: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

// 作品相关类型
export interface ArtworkDto {
  id: string;
  userId: string;
  templateId?: string | null; // 来源模板 ID
  title: string;
  canvasData: import('./canvas').CanvasData;
  thumbnail: string | null;
  isPublished: boolean;
  publishUrl: string | null;
  createdAt: string;
  updatedAt: string;
  template?: { // 模板信息
    id: string;
    title: string;
    category: string;
  };
}

// 模板相关类型
export interface TemplateDto {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  category: string;
  canvasData: import('./canvas').CanvasData;
  thumbnail: string | null;
  isPublic: boolean;
  useCount: number;
  createdAt: string;
  updatedAt: string;
  user?: {
    nickname: string;
    avatar: string;
  };
}

// 素材相关类型
export interface Asset {
  id: string;
  userId: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  fileType: string;
  folder: string | null;
  createdAt: string;
}

// 表单提交记录
export interface FormSubmission {
  id: string;
  artworkId: string;
  formData: Record<string, unknown>;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

// Webhook 配置
export interface Webhook {
  id: string;
  userId: string;
  artworkId: string;
  url: string;
  secret: string | null;
  isActive: boolean;
  createdAt: string;
}
