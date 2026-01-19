import type { CanvasData } from './canvas';

// 模板可见性
export type TemplateVisibility = 'private' | 'public';

// 模板分类
export type TemplateCategory =
  | 'promotion'     // 促销活动
  | 'event'         // 活动海报
  | 'education'     // 教育培训
  | 'festival'      // 节日祝福
  | 'recruitment'   // 招聘招生
  | 'notice'        // 通知公告
  | 'other';        // 其他

// 模板数据
export interface Template {
  id: string;                      // 模板 ID
  userId: string;                  // 创建者 ID
  title: string;                   // 模板标题
  description?: string;            // 模板描述
  category: TemplateCategory;      // 模板分类
  thumbnail?: string;              // 缩略图
  canvasData: CanvasData;          // 画布数据
  isPublic: boolean;               // 是否公开（发布到模板广场）
  useCount: number;                // 使用次数
  tags?: string[];                 // 标签
  createdAt: string;               // 创建时间
  updatedAt: string;               // 更新时间
  user?: {                         // 创建者信息（用于模板广场展示）
    nickname: string;
    avatar?: string;
  };
}
