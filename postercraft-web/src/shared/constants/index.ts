// 常量定义
import type { CanvasPreset } from '../types';

/**
 * 全局主题主色调
 * @type {string}
 */
export const THEME_PRIMARY_COLOR = '#1790FF';

/**
 * 画布预设尺寸配置映射表
 * 包含常用的海报、长图、公众号、朋友圈等尺寸定义
 * @type {Record<CanvasPreset, { width: number; height: number; label: string }>}
 */
export const CANVAS_PRESET_SIZES: Record<CanvasPreset, { width: number; height: number; label: string }> = {
  /** 手机海报 */
  'phone-poster': { width: 375, height: 667, label: '手机海报' },
  /** 手机长图 */
  'phone-long': { width: 375, height: 812, label: '手机长图' },
  /** 公众号首图 */
  'wechat-cover': { width: 900, height: 383, label: '公众号首图' },
  /** 公众号文章配图 */
  'wechat-article': { width: 750, height: 1334, label: '公众号文章配图' },
  /** 朋友圈方图 */
  'moments-square': { width: 1080, height: 1080, label: '朋友圈方图' },
  /** 朋友圈海报 */
  'moments-poster': { width: 750, height: 1334, label: '朋友圈海报' },
  /** 电商主图 */
  'ecommerce-main': { width: 800, height: 800, label: '电商主图' },
  /** 电商详情 */
  'ecommerce-detail': { width: 750, height: 1000, label: '电商详情' },
  /** 自定义尺寸 */
  'custom': { width: 0, height: 0, label: '自定义尺寸' },
};

/**
 * 画布预设选项列表
 * 用于下拉选择组件 (Select) 展示
 * @type {readonly { value: string; label: string }[]}
 */
export const CANVAS_PRESET_OPTIONS = [
  { value: 'phone-poster', label: '手机海报 (375x667)' },
  { value: 'phone-long', label: '手机长图 (375x812)' },
  { value: 'wechat-cover', label: '公众号首图 (900x383)' },
  { value: 'wechat-article', label: '公众号文章配图 (750x1334)' },
  { value: 'moments-square', label: '朋友圈方图 (1080x1080)' },
  { value: 'moments-poster', label: '朋友圈海报 (750x1334)' },
  { value: 'ecommerce-main', label: '电商主图 (800x800)' },
  { value: 'ecommerce-detail', label: '电商详情 (750x1000)' },
  { value: 'custom', label: '自定义尺寸' },
] as const;

/**
 * 旧版画布预设配置
 * @deprecated 保留以兼容旧代码，建议使用 CANVAS_PRESET_SIZES
 */
export const CANVAS_PRESETS = {
  // 手机海报
  /** 手机海报 */
  PHONE_POSTER: { width: 375, height: 667, name: '手机海报 (375x667)' },
  /** 手机长图 */
  PHONE_LONG: { width: 375, height: 812, name: '手机长图 (375x812)' },

  // 公众号
  /** 公众号首图 */
  WECHAT_COVER: { width: 900, height: 383, name: '公众号首图 (900x383)' },
  /** 公众号文章配图 */
  WECHAT_ARTICLE: { width: 750, height: 1334, name: '公众号文章配图 (750x1334)' },

  // 朋友圈
  /** 朋友圈方图 */
  MOMENTS_SQUARE: { width: 1080, height: 1080, name: '朋友圈方图 (1080x1080)' },
  /** 朋友圈海报 */
  MOMENTS_POSTER: { width: 750, height: 1334, name: '朋友圈海报 (750x1334)' },

  // 电商
  /** 电商主图 */
  ECOMMERCE_MAIN: { width: 800, height: 800, name: '电商主图 (800x800)' },
  /** 电商详情 */
  ECOMMERCE_DETAIL: { width: 750, height: 1000, name: '电商详情 (750x1000)' },
};

/**
 * 模板分类列表
 * 用于模板筛选和展示
 * @type {{ value: string; label: string }[]}
 */
export const TEMPLATE_CATEGORIES = [
  { value: 'promotion', label: '促销活动' },
  { value: 'event', label: '活动海报' },
  { value: 'education', label: '教育培训' },
  { value: 'festival', label: '节日祝福' },
  { value: 'recruitment', label: '招聘招生' },
  { value: 'notice', label: '通知公告' },
  { value: 'other', label: '其他' },
];

/**
 * 系统支持的字体列表
 * @type {{ value: string; label: string }[]}
 */
export const FONT_FAMILIES = [
  { value: 'PingFang SC', label: '苹方' },
  { value: 'Microsoft YaHei', label: '微软雅黑' },
  { value: 'SimHei', label: '黑体' },
  { value: 'SimSun', label: '宋体' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Helvetica', label: 'Helvetica' },
];

/**
 * 默认颜色板
 * 用于颜色选择器的预设选项
 * @type {string[]}
 */
export const DEFAULT_COLORS = [
  '#000000', '#333333', '#666666', '#999999', '#CCCCCC', '#FFFFFF',
  THEME_PRIMARY_COLOR, '#FF4757', '#FF6B6B', '#FFA502', '#FFD93D', '#6BCB77', '#4ECDC4',
  '#3498DB', '#9B59B6', '#E91E63', '#00BCD4', '#8BC34A', '#FF9800',
];

/**
 * 文字元素的默认样式配置
 */
export const DEFAULT_TEXT_STYLE = {
  /** 字体族 */
  family: 'PingFang SC',
  /** 字号 (px) */
  size: 16,
  /** 字体颜色 */
  color: '#333333',
  /** 是否加粗 */
  bold: false,
  /** 是否斜体 */
  italic: false,
  /** 是否有下划线 */
  underline: false,
  /** 对齐方式 */
  align: 'left' as const,
  /** 行高 (倍数) */
  lineHeight: 1.5,
  /** 字间距 (px) */
  letterSpacing: 0,
  /** 排版方向 */
  direction: 'horizontal' as const,
};

/**
 * 提交按钮元素的默认样式配置
 */
export const DEFAULT_BUTTON_STYLE = {
  /** 背景颜色 */
  backgroundColor: THEME_PRIMARY_COLOR,
  /** 文字颜色 */
  textColor: '#FFFFFF',
  /** 圆角大小 (px) */
  borderRadius: 8,
  /** 字体大小 (px) */
  fontSize: 16,
};

/**
 * 链接按钮元素的默认样式配置
 */
export const DEFAULT_LINK_BUTTON_STYLE = {
  /** 背景颜色 */
  backgroundColor: 'transparent',
  /** 文字颜色 */
  textColor: THEME_PRIMARY_COLOR,
  /** 圆角大小 (px) */
  borderRadius: 0,
  /** 字体大小 (px) */
  fontSize: 16,
};

/**
 * 表单输入框元素的默认样式配置
 */
export const DEFAULT_INPUT_STYLE = {
  /** 边框颜色 */
  borderColor: '#DDDDDD',
  /** 圆角大小 (px) */
  borderRadius: 8,
  /** 背景颜色 */
  backgroundColor: 'transparent',
  /** 文字颜色 */
  textColor: '#333333',
  /** 占位符颜色 */
  placeholderColor: '#999999',
  /** 字体大小 (px) */
  fontSize: 14,
};

/**
 * 表单下拉选择元素的默认样式配置
 */
export const DEFAULT_SELECT_STYLE = {
  /** 边框颜色 */
  borderColor: '#DDDDDD',
  /** 圆角大小 (px) */
  borderRadius: 8,
  /** 背景颜色 */
  backgroundColor: 'transparent',
  /** 文字颜色 */
  textColor: '#333333',
  /** 占位符颜色 */
  placeholderColor: '#999999',
};

/**
 * 本地存储使用的 Key 常量
 */
export const STORAGE_KEYS = {
  /** 访问令牌 */
  ACCESS_TOKEN: 'accessToken',
  /** 用户信息 */
  USER_INFO: 'userInfo',
  /** 编辑器草稿 */
  EDITOR_DRAFT: 'editorDraft',
};

/**
 * 后端 API 接口路径配置
 */
export const API_PATHS = {
  /** 认证相关接口 */
  AUTH: {
    /** 注册 */
    REGISTER: '/auth/register',
    /** 登录 */
    LOGIN: '/auth/login',
    /** 登出 */
    LOGOUT: '/auth/logout',
    /** 获取当前用户信息 */
    ME: '/auth/me',
  },
  /** 作品管理接口 */
  ARTWORKS: '/artworks',
  /** 模板管理接口 */
  TEMPLATES: '/templates',
  /** 素材管理接口 */
  ASSETS: '/assets',
  /** 发布作品接口 */
  PUBLISH: '/publish',
  /** 表单数据接口 */
  FORMS: '/forms',
  /** Webhook 接口 */
  WEBHOOKS: '/webhooks',
  /** AI 相关接口 */
  AI: '/ai',
};
