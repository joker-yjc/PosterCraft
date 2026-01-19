import type { SubmitButtonElement } from '@/shared/types';

interface Props {
  element: SubmitButtonElement;
  onSubmit?: (buttonElement: SubmitButtonElement) => void;
}

export const SubmitButtonPreview = ({ element, onSubmit }: Props) => {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: element.position.x,
    top: element.position.y,
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    backgroundColor: element.style.backgroundColor,
    color: element.style.textColor,
    border: 'none',
    borderRadius: element.style.borderRadius,
    fontSize: element.style.fontSize,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  };

  return (
    <button
      type="button"
      onClick={() => onSubmit?.(element)}
      style={baseStyle}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
    >
      {element.text}
    </button>
  );
};
