import type { CanvasData } from './canvas';

// 作品状态
export type ArtworkStatus = 'draft' | 'published' | 'offline';

// 单条发布记录
export interface PublishRecord {
  id: string; // 发布记录 ID
  publishedId: string; // 关联的 publishedArtwork ID
  publishUrl: string; // 发布链接
  detailUrl: string; // 详情链接
  status: 'published' | 'offline'; // 发布状态
  publishTime: string; // 发布时间
  viewCount: number; // 浏览量
  copyCount: number; // 复制次数
  version: number; // 版本号
  title: string; // 发布时的标题
  description?: string; // 发布时的描述
}

// 作品数据
export interface Artwork {
  id: string; // 作品 ID
  title: string; // 作品标题
  description?: string; // 作品描述
  thumbnail?: string; // 缩略图
  canvasData: CanvasData; // 画布数据
  publishHistory: PublishRecord[]; // 发布历史记录
  category?: string; // 分类
  tags?: string[]; // 标签
  createdAt: string; // 创建时间
  updatedAt: string; // 更新时间
}

// 获取最新的已发布记录
export const getLatestPublish = (artwork: Artwork): PublishRecord | undefined => {
  return artwork?.publishHistory?.filter?.((p) => p.status === 'published').sort((a, b) => new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime())[0];
};

// 获取作品状态
export const getArtworkStatus = (artwork: Artwork): ArtworkStatus => {
  const latestPublish = getLatestPublish(artwork);
  if (!latestPublish) return 'draft';
  return latestPublish.status === 'published' ? 'published' : 'offline';
};
