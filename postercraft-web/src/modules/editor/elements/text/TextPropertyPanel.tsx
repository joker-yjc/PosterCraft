import { Input, InputNumber, Select, Switch, ColorPicker, Divider } from 'antd';
import type { TextElement } from '@/shared/types';
import { FONT_FAMILIES, DEFAULT_COLORS } from '@/shared/constants';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: TextElement;
  onUpdate: (updates: Partial<TextElement>) => void;
}

export const TextPropertyPanel = ({ element, onUpdate }: Props) => {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>文字属性</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>内容</span>
        <Input.TextArea
          size="small"
          rows={3}
          value={element.content}
          onChange={(e) => onUpdate({ content: e.target.value })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>字体</span>
        <Select
          size="small"
          style={{ width: '100%' }}
          value={element.font.family}
          options={FONT_FAMILIES}
          onChange={(val) => onUpdate({ font: { ...element.font, family: val } })}
        />
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>字号</span>
          <InputNumber
            size="small"
            min={12}
            max={200}
            value={element.font.size}
            onChange={(val) => onUpdate({ font: { ...element.font, size: val || 16 } })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>颜色</span>
          <ColorPicker
            size="small"
            value={element.font.color}
            onChange={(color) => onUpdate({ font: { ...element.font, color: color.toHexString() } })}
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>对齐</span>
        <Select
          size="small"
          style={{ width: '100%' }}
          value={element.font.align}
          options={[
            { label: '左对齐', value: 'left' },
            { label: '居中', value: 'center' },
            { label: '右对齐', value: 'right' },
          ]}
          onChange={(val) => onUpdate({ font: { ...element.font, align: val } })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>文字方向</span>
        <Select
          size="small"
          style={{ width: '100%' }}
          value={element.font.direction || 'horizontal'}
          options={[
            { label: '水平', value: 'horizontal' },
            { label: '垂直', value: 'vertical' },
          ]}
          onChange={(val) => onUpdate({ font: { ...element.font, direction: val } })}
        />
      </div>

      <Divider style={{ margin: '12px 0' }} />

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>加粗</span>
          <Switch
            size="small"
            checked={element.font.bold}
            onChange={(val) => onUpdate({ font: { ...element.font, bold: val } })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>斜体</span>
          <Switch
            size="small"
            checked={element.font.italic}
            onChange={(val) => onUpdate({ font: { ...element.font, italic: val } })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>下划线</span>
          <Switch
            size="small"
            checked={element.font.underline}
            onChange={(val) => onUpdate({ font: { ...element.font, underline: val } })}
          />
        </div>
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>行高</span>
          <InputNumber
            size="small"
            min={1}
            max={3}
            step={0.1}
            value={element.font.lineHeight}
            onChange={(val) => onUpdate({ font: { ...element.font, lineHeight: val || 1.5 } })}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>字距</span>
          <InputNumber
            size="small"
            min={-5}
            max={20}
            value={element.font.letterSpacing}
            onChange={(val) => onUpdate({ font: { ...element.font, letterSpacing: val || 0 } })}
          />
        </div>
      </div>
    </div>
  );
};
