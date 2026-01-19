import type { FormSelectElement } from '@/shared/types';
import { useDataSource } from '../../hooks/useDataSource';

interface Props {
  element: FormSelectElement;
  formData?: Record<string, string>;
  onFieldChange?: (fieldName: string, value: string) => void;
  error?: string;
}

export const FormSelectPreview = ({ element, formData = {}, onFieldChange, error }: Props) => {
  const value = formData[element.fieldName] || '';

  // 使用数据源 Hook 获取选项
  const { options, loading } = useDataSource({
    config: element.dataSource,
    autoLoad: true,
  });

  const baseStyle: React.CSSProperties = {
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    padding: '0 12px',
    border: `1px solid ${element.style.borderColor}`,
    borderRadius: element.style.borderRadius,
    backgroundColor: element.style.backgroundColor,
    color: value ? element.style.textColor : element.style.placeholderColor,
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
    cursor: 'pointer',
  };

  return (
    <div style={{ position: 'absolute', left: element.position.x, top: element.position.y }}>
      <select
        value={value}
        onChange={(e) => onFieldChange?.(element.fieldName, e.target.value)}
        required={element.required}
        disabled={loading}
        style={{
          ...baseStyle,
          borderColor: error ? '#ff4d4f' : element.style.borderColor,
        }}
      >
        <option value="" disabled>
          {loading ? '加载中...' : element.placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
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
