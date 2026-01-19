/**
 * 移动端 rem 适配工具
 * 将 px 值转换为 rem，实现响应式布局
 */

// 设计稿基准宽度（与画布宽度一致）
const BASE_WIDTH = 375;
// 基准 font-size
const BASE_FONT_SIZE = 16;

/**
 * 设置根元素 font-size
 * 根据屏幕宽度动态计算
 */
export const setRootFontSize = (designWidth: number = BASE_WIDTH) => {
  const screenWidth = window.innerWidth;
  const fontSize = (screenWidth / designWidth) * BASE_FONT_SIZE;
  document.documentElement.style.fontSize = `${fontSize}px`;
};

/**
 * px 转 rem
 * @param px - 像素值
 * @param designWidth - 设计稿宽度
 * @returns rem 值
 */
export const px2rem = (px: number, designWidth: number = BASE_WIDTH): number => {
  return (px / designWidth) * (BASE_FONT_SIZE / 16);
};

/**
 * rem 转 px
 * @param rem - rem 值
 * @param designWidth - 设计稿宽度
 * @returns 像素值
 */
export const rem2px = (rem: number, designWidth: number = BASE_WIDTH): number => {
  return rem * (designWidth / BASE_FONT_SIZE);
};

/**
 * 初始化 rem 适配
 * 监听窗口大小变化，动态调整 font-size
 */
export const initRemAdapter = (designWidth: number = BASE_WIDTH) => {
  // 初始设置
  setRootFontSize(designWidth);

  // 监听窗口大小变化
  let resizeTimer: number;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setRootFontSize(designWidth);
    }, 100) as unknown as number;
  });

  // 监听屏幕旋转
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      setRootFontSize(designWidth);
    }, 300);
  });
};
