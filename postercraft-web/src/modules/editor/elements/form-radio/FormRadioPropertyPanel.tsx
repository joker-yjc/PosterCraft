import { Input, Switch, Radio, Divider, ColorPicker, InputNumber, Select } from 'antd';
import type { FormRadioElement } from '@/shared/types';
import { DEFAULT_COLORS, FONT_FAMILIES } from '@/shared/constants';
import { DataSourceEditor } from '../../components/DataSourceEditor';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: FormRadioElement;
  onUpdate: (updates: Partial<FormRadioElement>) => void;
}

export const FormRadioPropertyPanel = ({ element, onUpdate }: Props) => {
  const font = element.style.font ?? {
    family: element.style.fontFamily ?? 'PingFang SC',
    size: element.style.fontSize ?? 14,
    bold: element.style.bold ?? false,
    italic: element.style.italic ?? false,
    underline: element.style.underline ?? false,
  };

  const handleUpdateFont = (updates: Partial<typeof font>) => {
    onUpdate({
      style: {
        ...element.style,
        font: {
          ...font,
          ...updates,
        },
      },
    });
  };

  const handleDataSourceChange = (dataSource: FormRadioElement['dataSource']) => {
    const updates: Partial<FormRadioElement> = { dataSource };
    if (dataSource.type === 'manual' && dataSource.manualOptions) {
      updates.options = dataSource.manualOptions;
    }
    onUpdate(updates);
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>
        {element.type === 'form-radio' ? '单选' : '多选'}属性
      </div>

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
        <span className={styles.propLabel}>布局方式</span>
        <Radio.Group
          size="small"
          value={element.layout}
          onChange={(e) => onUpdate({ layout: e.target.value })}
        >
          <Radio.Button value="horizontal">横向</Radio.Button>
          <Radio.Button value="vertical">纵向</Radio.Button>
        </Radio.Group>
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>必填</span>
        <Switch
          size="small"
          checked={element.required}
          onChange={(val) => onUpdate({ required: val })}
        />
      </div>

      <Divider style={{ margin: '16px 0' }} />

      <div className={styles.sectionTitle}>样式</div>
      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>文字色</span>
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
          <span className={styles.propLabel}>框颜色</span>
          <ColorPicker
            size="small"
            value={element.style.activeColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, activeColor: color.toHexString() } })
            }
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>字体</span>
        <Select
          size="small"
          style={{ width: '100%' }}
          value={font.family}
          options={FONT_FAMILIES}
          onChange={(val) => handleUpdateFont({ family: val })}
        />
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>字号</span>
          <InputNumber
            size="small"
            min={10}
            max={200}
            value={font.size}
            onChange={(val) => handleUpdateFont({ size: val ?? 14 })}
          />
        </div>
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>加粗</span>
          <Switch
            size="small"
            checked={font.bold}
            onChange={(val) => handleUpdateFont({ bold: val })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>斜体</span>
          <Switch
            size="small"
            checked={font.italic}
            onChange={(val) => handleUpdateFont({ italic: val })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>下划线</span>
          <Switch
            size="small"
            checked={font.underline}
            onChange={(val) => handleUpdateFont({ underline: val })}
          />
        </div>
      </div>

      <Divider style={{ margin: '16px 0' }} />

      <div className={styles.sectionTitle}>数据源配置</div>
      <DataSourceEditor value={element.dataSource} onChange={handleDataSourceChange} />
    </div>
  );
};
