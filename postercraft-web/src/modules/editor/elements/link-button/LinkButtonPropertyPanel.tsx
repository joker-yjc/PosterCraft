import { Input, InputNumber, Switch } from 'antd';
import type { LinkButtonElement } from '@/shared/types';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: LinkButtonElement;
  onUpdate: (updates: Partial<LinkButtonElement>) => void;
}

export const LinkButtonPropertyPanel = ({ element, onUpdate }: Props) => {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>跳转按钮</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>按钮文字</span>
        <Input
          size="small"
          value={element.text}
          onChange={(e) => onUpdate({ text: e.target.value })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>跳转链接</span>
        <Input
          size="small"
          placeholder="https://"
          value={element.linkUrl}
          onChange={(e) => onUpdate({ linkUrl: e.target.value })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>新窗口打开</span>
        <Switch
          size="small"
          checked={element.openInNewTab}
          onChange={(val) => onUpdate({ openInNewTab: val })}
        />
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>字号</span>
          <InputNumber
            size="small"
            min={12}
            max={24}
            value={element.style.fontSize}
            onChange={(val) => onUpdate({ style: { ...element.style, fontSize: val || 16 } })}
          />
        </div>
      </div>
    </div>
  );
};
