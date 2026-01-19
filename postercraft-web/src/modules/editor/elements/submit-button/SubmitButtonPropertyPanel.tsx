import { Input, ColorPicker, Slider, InputNumber, Radio, Divider, Form } from 'antd';
import type { SubmitButtonElement } from '@/shared/types';
import { DEFAULT_COLORS } from '@/shared/constants';
import styles from '../shared/PropertyPanel.module.scss';

interface Props {
  element: SubmitButtonElement;
  onUpdate: (updates: Partial<SubmitButtonElement>) => void;
}

export const SubmitButtonPropertyPanel = ({ element, onUpdate }: Props) => {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>提交按钮</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>按钮文字</span>
        <Input
          size="small"
          value={element.text}
          onChange={(e) => onUpdate({ text: e.target.value })}
        />
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>背景色</span>
          <ColorPicker
            size="small"
            value={element.style.backgroundColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, backgroundColor: color.toHexString() } })
            }
            presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
          />
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>文字色</span>
          <ColorPicker
            size="small"
            value={element.style.textColor}
            onChange={(color) =>
              onUpdate({ style: { ...element.style, textColor: color.toHexString() } })
            }
          />
        </div>
      </div>

      <div className={styles.propRow}>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>圆角</span>
          <Slider
            min={0}
            max={24}
            value={element.style.borderRadius}
            onChange={(val) => onUpdate({ style: { ...element.style, borderRadius: val } })}
            style={{ flex: 1 }}
          />
        </div>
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

      <div className={styles.propItem}>
        <span className={styles.propLabel}>成功提示</span>
        <Input
          size="small"
          value={element.successMessage}
          onChange={(e) => onUpdate({ successMessage: e.target.value })}
        />
      </div>

      <Divider style={{ margin: '16px 0' }} />

      <div className={styles.sectionTitle}>接口配置（可选）</div>

      <Form size="small" layout="vertical" style={{ marginTop: 12 }}>
        <Form.Item label="接口地址" style={{ marginBottom: 12 }}>
          <Input
            placeholder="https://api.example.com/submit"
            value={element.apiConfig?.url}
            onChange={(e) =>
              onUpdate({
                apiConfig: { ...element.apiConfig!, url: e.target.value },
              })
            }
          />
        </Form.Item>

        <Form.Item label="请求方法" style={{ marginBottom: 12 }}>
          <Radio.Group
            value={element.apiConfig?.method || 'POST'}
            onChange={(e) =>
              onUpdate({
                apiConfig: { ...element.apiConfig!, method: e.target.value },
              })
            }
          >
            <Radio.Button value="POST">POST</Radio.Button>
            <Radio.Button value="PUT">PUT</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <div style={{ fontSize: 12, color: '#999' }}>
          配置接口后将以 JSON 格式提交表单数据，不配置则仅显示成功提示
        </div>
      </Form>
    </div>
  );
};
