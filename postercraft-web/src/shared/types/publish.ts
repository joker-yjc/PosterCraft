// 发布相关类型定义

export interface PublishConfig {
  title: string; // 作品标题
  description?: string; // 作品描述
  category?: string; // 作品分类
  tags?: string[]; // 标签
  isPublic: boolean; // 是否公开
  allowCopy?: boolean; // 是否允许复制
}

export interface PublishedArtwork {
  id: string; // 作品 ID
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  isPublic: boolean;
  allowCopy?: boolean;
  publishUrl: string; // 发布链接
  qrCodeUrl: string; // 二维码链接
  viewCount: number; // 浏览量
  copyCount: number; // 复制次数
  publishTime: string; // 发布时间
  updateTime: string; // 更新时间
  status: 'draft' | 'published' | 'offline'; // 状态
}
