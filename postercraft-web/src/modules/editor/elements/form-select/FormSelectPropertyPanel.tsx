import { Input, Switch, Divider, ColorPicker, InputNumber } from 'antd';
import type { FormSelectElement } from '@/shared/types';
import { DEFAULT_COLORS } from '@/shared/constants';
import { DataSourceEditor } from '../../components/DataSourceEditor';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: FormSelectElement;
  onUpdate: (updates: Partial<FormSelectElement>) => void;
}

export const FormSelectPropertyPanel = ({ element, onUpdate }: Props) => {
  // 数据源变更时同步更新 options
  const handleDataSourceChange = (dataSource: typeof element.dataSource) => {
    const updates: Partial<FormSelectElement> = { dataSource };

    // 如果是手动模式，同步更新 options
    if (dataSource.type === 'manual' && dataSource.manualOptions) {
      updates.options = dataSource.manualOptions;
    }

    onUpdate(updates);
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>下拉选择属性</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>字段名</span>
        <Input
          size="small"
          value={element.fieldName}
          onChange={(e) => onUpdate({ fieldName: e.target.value })}
          placeholder="field_name"
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>占位文本</span>
        <Input
          size="small"
          value={element.placeholder}
          onChange={(e) => onUpdate({ placeholder: e.target.value })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>必填</span>
        <Switch
          size="small"
          checked={element.required}
          onChange={(val) => onUpdate({ required: val })}
        />
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>边框色</span>
          <ColorPicker
            size="small"
            value={element.style.borderColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, borderColor: color.toHexString() } })
            }
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>圆角</span>
          <InputNumber
            size="small"
            min={0}
            max={24}
            value={element.style.borderRadius}
            onChange={(val) => onUpdate({ style: { ...element.style, borderRadius: val || 0 } })}
          />
        </div>
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>文字颜色</span>
          <ColorPicker
            size="small"
            value={element.style.textColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, textColor: color.toHexString() } })
            }
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>占位文字颜色</span>
          <ColorPicker
            size="small"
            value={element.style.placeholderColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, placeholderColor: color.toHexString() } })
            }
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
      </div>

      <Divider style={{ margin: '16px 0' }} />

      <div className={styles.sectionTitle}>数据源配置</div>
      <DataSourceEditor value={element.dataSource} onChange={handleDataSourceChange} />
    </div>
  );
};
