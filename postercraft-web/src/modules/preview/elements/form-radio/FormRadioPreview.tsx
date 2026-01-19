import type { FormRadioElement } from '@/shared/types';
import { useDataSource } from '../../hooks/useDataSource';

interface Props {
  element: FormRadioElement;
  formData?: Record<string, string>;
  onFieldChange?: (fieldName: string, value: string) => void;
  error?: string;
}

export const FormRadioPreview = ({ element, formData = {}, onFieldChange, error }: Props) => {
  const isCheckbox = element.type === 'form-checkbox';
  const value = formData[element.fieldName] || '';
  const selectedValues = value ? value.split(',') : [];
  const font = element.style.font ?? {
    family: element.style.fontFamily ?? 'PingFang SC',
    size: element.style.fontSize ?? 14,
    bold: element.style.bold ?? false,
    italic: element.style.italic ?? false,
    underline: element.style.underline ?? false,
  };
  const fontSize = font.size;
  const fontFamily = font.family;

  // 使用数据源 Hook 获取选项
  const { options } = useDataSource({
    config: element.dataSource,
    autoLoad: true,
  });

  const handleChange = (optValue: string, checked: boolean) => {
    if (isCheckbox) {
      const newValues = checked
        ? [...selectedValues, optValue]
        : selectedValues.filter((v) => v !== optValue);
      onFieldChange?.(element.fieldName, newValues.join(','));
    } else {
      onFieldChange?.(element.fieldName, optValue);
    }
  };

  const baseStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: element.layout === 'horizontal' ? 'row' : 'column',
    gap: element.layout === 'horizontal' ? 20 : 8,
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    overflow: 'hidden',
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: element.position.x,
        top: element.position.y,
      }}
    >
      <div style={baseStyle}>
        {options.map((opt) => {
          const checked = isCheckbox ? selectedValues.includes(opt.value) : value === opt.value;
          const controlSize = 16;

          return (
            <label
              key={opt.value}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                color: element.style.textColor,
                fontSize,
                fontFamily,
                fontWeight: font.bold ? 'bold' : 'normal',
                fontStyle: font.italic ? 'italic' : 'normal',
                textDecoration: font.underline ? 'underline' : 'none',
              }}
            >
              <input
                type={isCheckbox ? 'checkbox' : 'radio'}
                name={element.fieldName}
                value={opt.value}
                checked={checked}
                onChange={(e) => handleChange(opt.value, e.target.checked)}
                style={{
                  position: 'absolute',
                  opacity: 0,
                  pointerEvents: 'none',
                  width: 1,
                  height: 1,
                }}
              />
              <span
                style={{
                  width: controlSize,
                  height: controlSize,
                  boxSizing: 'border-box',
                  border: `1px solid ${element.style.activeColor}`,
                  borderRadius: isCheckbox ? 3 : 999,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  backgroundColor: checked ? element.style.activeColor : 'transparent',
                }}
              >
                {checked ? (
                  isCheckbox ? (
                    <span
                      style={{
                        width: 8,
                        height: 4,
                        borderLeft: '2px solid #ffffff',
                        borderBottom: '2px solid #ffffff',
                        transform: 'rotate(-45deg)',
                        marginTop: -1,
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: '#ffffff',
                      }}
                    />
                  )
                ) : null}
              </span>
              {opt.label}
            </label>
          );
        })}
      </div>
      {error && (
        <div
          style={{
            marginTop: 4,
            fontSize: 12,
            color: '#ff4d4f',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
};
