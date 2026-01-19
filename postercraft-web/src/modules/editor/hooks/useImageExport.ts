import { useCallback } from 'react';
import type Konva from 'konva';

export const useImageExport = (stageRef: React.RefObject<Konva.Stage>) => {
  const exportImage = useCallback(
    async (format: 'png' | 'jpg', scale: number, quality: number): Promise<void> => {
      const stage = stageRef.current;
      if (!stage) {
        throw new Error('Canvas not ready');
      }

      return new Promise((resolve, reject) => {
        try {
          // 获取原始缩放比例
          const originalScale = stage.scaleX();

          // 设置导出缩放比例
          stage.scale({ x: scale, y: scale });

          // 获取导出尺寸
          const width = stage.width() * scale;
          const height = stage.height() * scale;

          // 导出为 dataURL
          const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
          const dataURL = stage.toDataURL({
            mimeType,
            quality,
            pixelRatio: 1, // 已经通过 scale 控制了，这里设为 1
            width,
            height,
          });

          // 恢复原始缩放
          stage.scale({ x: originalScale, y: originalScale });

          // 下载图片
          const link = document.createElement('a');
          const timestamp = new Date().getTime();
          link.download = `poster-${timestamp}.${format}`;
          link.href = dataURL;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          resolve();
        } catch (error) {
          reject(error);
        }
      });
    },
    [stageRef]
  );

  return { exportImage };
};
