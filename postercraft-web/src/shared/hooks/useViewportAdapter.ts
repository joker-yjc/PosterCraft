import { useEffect } from 'react';

/**
 * 移动端 viewport 缩放适配 Hook
 * 根据画布宽度动态设置 viewport，使画布自适应屏幕宽度
 * 
 * @param canvasWidth - 画布宽度（设计稿宽度）
 * @param enabled - 是否启用适配，默认 true
 */
export const useViewportAdapter = (canvasWidth: number | null, enabled: boolean = true) => {
  useEffect(() => {
    if (!enabled || !canvasWidth) return;

    // 获取屏幕宽度
    const screenWidth = window.innerWidth;
    // 计算缩放比例
    const scale = screenWidth / canvasWidth;

    // 查找或创建 viewport meta 标签
    let viewportMeta = document.querySelector('meta[name="viewport"]') as HTMLMetaElement;
    if (!viewportMeta) {
      viewportMeta = document.createElement('meta');
      viewportMeta.setAttribute('name', 'viewport');
      document.head.appendChild(viewportMeta);
    }

    // 保存原始 viewport 配置
    const originalContent = viewportMeta.getAttribute('content') ||
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';

    // 设置适配后的 viewport
    viewportMeta.setAttribute(
      'content',
      `width=${canvasWidth}, initial-scale=${scale}, maximum-scale=${scale}, minimum-scale=${scale}, user-scalable=no`
    );

    // 清理函数：恢复原始 viewport
    return () => {
      if (viewportMeta) {
        viewportMeta.setAttribute('content', originalContent);
      }
    };
  }, [canvasWidth, enabled]);
};
