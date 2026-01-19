// 品牌配置接口
export interface BrandConfig {
  name: string; // 品牌名称
  logo?: string; // 品牌 Logo URL
  link?: string; // 点击跳转链接
  showPoweredBy?: boolean; // 是否显示 "Powered by"
  customText?: string; // 自定义文本，替代默认的 "Powered by {name}"
}

// 默认品牌配置
export const DEFAULT_BRAND_CONFIG: BrandConfig = {
  name: 'PosterCraft',
  showPoweredBy: true,
  link: '/',
};
