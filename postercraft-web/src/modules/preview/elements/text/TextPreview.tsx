import type { TextElement } from '@/shared/types';

interface Props {
  element: TextElement;
}

export const TextPreview = ({ element }: Props) => {
  const direction = element.font.direction ?? 'horizontal';
  const isVertical = direction === 'vertical';
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: element.position.x,
    top: element.position.y,
    width: element.size.width,
    opacity: element.opacity,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    transformOrigin: 'top left',
    fontFamily: element.font.family,
    fontSize: element.font.size,
    color: element.font.color,
    fontWeight: element.font.bold ? 'bold' : 'normal',
    fontStyle: element.font.italic ? 'italic' : 'normal',
    textDecoration: element.font.underline ? 'underline' : 'none',
    textAlign: element.font.align,
    lineHeight: element.font.lineHeight,
    letterSpacing: element.font.letterSpacing,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    writingMode: isVertical ? 'vertical-rl' : 'horizontal-tb',
    textOrientation: isVertical ? 'upright' : 'mixed',
  };

  return <div style={baseStyle}>{element.content}</div>;
};
