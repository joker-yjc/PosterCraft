import type { FormInputElement } from '@/shared/types';

interface Props {
  element: FormInputElement;
  formData?: Record<string, string>;
  onFieldChange?: (fieldName: string, value: string) => void;
  error?: string;
}

export const FormInputPreview = ({ element, formData = {}, onFieldChange, error }: Props) => {
  // 根据 inputType映射到HTML input type
  const getHtmlInputType = (inputType: string): string => {
    switch (inputType) {
      case 'phone':
        return 'tel';
      case 'email':
        return 'email';
      case 'url':
        return 'url';
      case 'number':
        return 'number';
      case 'idcard':
      case 'text':
      default:
        return 'text';
    }
  };

  const baseStyle: React.CSSProperties = {
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    padding: '0 12px',
    border: `1px solid ${element.style.borderColor}`,
    borderRadius: element.style.borderRadius,
    backgroundColor: element.style.backgroundColor,
    color: element.style.textColor,
    fontSize: element.style.fontSize,
    outline: 'none',
    boxSizing: 'border-box',
  };

  const placeholderStyle = `
    ::placeholder {
      color: ${element.style.placeholderColor};
      opacity: 1;
    }
    ::-webkit-input-placeholder {
      color: ${element.style.placeholderColor};
    }
    ::-moz-placeholder {
      color: ${element.style.placeholderColor};
    }
    :-ms-input-placeholder {
      color: ${element.style.placeholderColor};
    }
  `;

  return (
    <div style={{ position: 'absolute', left: element.position.x, top: element.position.y }}>
      <style>{placeholderStyle}</style>
      <input
        type={getHtmlInputType(element.inputType)}
        placeholder={element.placeholder}
        value={formData[element.fieldName] || ''}
        onChange={(e) => onFieldChange?.(element.fieldName, e.target.value)}
        required={element.required}
        style={{
          ...baseStyle,
          borderColor: error ? '#ff4d4f' : element.style.borderColor,
        }}
      />
      {error && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: '100%',
            marginTop: 4,
            fontSize: 12,
            color: '#ff4d4f',
            whiteSpace: 'nowrap',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
};
