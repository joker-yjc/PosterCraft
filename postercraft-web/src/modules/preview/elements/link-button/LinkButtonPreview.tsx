import type { LinkButtonElement } from '@/shared/types';
import { THEME_PRIMARY_COLOR } from '@/shared/constants';

interface Props {
  element: LinkButtonElement;
}

export const LinkButtonPreview = ({ element }: Props) => {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: element.position.x,
    top: element.position.y,
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    color: THEME_PRIMARY_COLOR,
    textDecoration: 'none',
    fontSize: element.style.fontSize,
    fontWeight: 'bold',
    transition: 'opacity 0.2s',
  };

  return (
    <a
      href={element.linkUrl || '#'}
      target={element.openInNewTab ? '_blank' : '_self'}
      rel="noopener noreferrer"
      style={baseStyle}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
    >
      {element.text}
    </a>
  );
};
