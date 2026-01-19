import { Select, Switch, Divider, Radio } from 'antd';
import type { ImageElement } from '@/shared/types';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: ImageElement;
  onUpdate: (updates: Partial<ImageElement>) => void;
}

export const ImagePropertyPanel = ({ element, onUpdate }: Props) => {
  const backgroundRepeatOptions: Array<{
    label: string;
    value: NonNullable<ImageElement['backgroundRepeat']>;
  }> = [
      { label: '不重复', value: 'no-repeat' },
      { label: '平铺', value: 'repeat' },
      { label: '水平平铺', value: 'repeat-x' },
      { label: '垂直平铺', value: 'repeat-y' },
    ];

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>图片属性</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>背景模式</span>
        <Switch
          size="small"
          checked={element.isBackground}
          onChange={(val) => onUpdate({ isBackground: val })}
        />
      </div>

      {element.isBackground && (
        <div style={{ fontSize: 12, color: '#999', marginTop: 8, lineHeight: 1.5 }}>
          背景模式将自动铺满整个画布，不可移动和缩放
        </div>
      )}

      {!element.isBackground ? (
        // 普通模式：适应方式
        <div className={styles.propItem}>
          <span className={styles.propLabel}>适应方式</span>
          <Select
            size="small"
            style={{ width: '100%' }}
            value={element.fit}
            options={[
              { label: '包含 (Contain)', value: 'contain' },
              { label: '覆盖 (Cover)', value: 'cover' },
              { label: '拉伸 (Fill)', value: 'fill' },
            ]}
            onChange={(val) => onUpdate({ fit: val })}
          />
        </div>
      ) : (
        // 背景模式：重复和尺寸
        <>
          <Divider style={{ margin: '12px 0' }} />

          <div className={styles.propItem}>
            <span className={styles.propLabel}>重复方式</span>
            <Select
              size="small"
              style={{ width: '100%' }}
              value={element.backgroundRepeat || 'no-repeat'}
              options={backgroundRepeatOptions}
              onChange={(val) => onUpdate({ backgroundRepeat: val })}
            />
          </div>

          <div className={styles.propItem}>
            <span className={styles.propLabel}>背景尺寸</span>
            <Radio.Group
              size="small"
              value={element.backgroundSize || 'cover'}
              onChange={(e) => onUpdate({ backgroundSize: e.target.value })}
            >
              <Radio.Button value="auto">原始</Radio.Button>
              <Radio.Button value="cover">覆盖</Radio.Button>
              <Radio.Button value="contain">包含</Radio.Button>
            </Radio.Group>
          </div>
        </>
      )}
    </div>
  );
};
