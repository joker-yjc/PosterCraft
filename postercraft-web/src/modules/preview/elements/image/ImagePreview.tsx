import type { ImageElement } from '@/shared/types';

interface Props {
  element: ImageElement;
}

export const ImagePreview = ({ element }: Props) => {
  // 背景模式 - 铺满画布（位置和尺寸由父容器控制）
  if (element.isBackground) {
    const baseStyle: React.CSSProperties = {
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      opacity: element.opacity,
      backgroundImage: `url(${element.src})`,
      backgroundRepeat: element.backgroundRepeat || 'no-repeat',
      backgroundSize: element.backgroundSize || 'cover',
      backgroundPosition: 'top left',
      pointerEvents: 'none', // 背景不影响点击事件
    };

    return <div style={baseStyle} />;
  }

  // 普通图片模式
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: element.position.x,
    top: element.position.y,
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    objectFit: element.fit,
  };

  return <img src={element.src} alt="" style={baseStyle} />;
};
