import { Input, Select, Switch, ColorPicker, InputNumber, Alert, Collapse } from 'antd';
import type { FormInputElement } from '@/shared/types';
import { DEFAULT_COLORS } from '@/shared/constants';
import styles from '../shared/PropertyPanel.module.scss';

const { TextArea } = Input;

interface Props {
  element: FormInputElement;
  onUpdate: (updates: Partial<FormInputElement>) => void;
}

export const FormInputPropertyPanel = ({ element, onUpdate }: Props) => {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>输入框属性</div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>字段名</span>
        <Input
          size="small"
          value={element.fieldName}
          onChange={(e) => onUpdate({ fieldName: e.target.value })}
        />
      </div>

      <div className={styles.propItem}>
        <span className={styles.propLabel}>输入类型</span>
        <Select
          size="small"
          style={{ width: '100%' }}
          value={element.inputType}
          options={[
            { label: '文本', value: 'text' },
            { label: '手机号', value: 'phone' },
            { label: '邮箱', value: 'email' },
            { label: '网址', value: 'url' },
            { label: '数字', value: 'number' },
            { label: '身份证', value: 'idcard' },
            { label: '自定义', value: 'custom' },
          ]}
          onChange={(val) => onUpdate({ inputType: val })}
        />
      </div>

      {/* 自定义正则配置 */}
      {element.inputType === 'custom' && (
        <>
          <Alert
            message="自定义正则校验"
            description="请输入JavaScript正则表达式，例如：^\d{6}$ 表示6位数字"
            type="info"
            showIcon
            style={{ marginBottom: 12, fontSize: 12 }}
          />
          <div className={styles.propItem}>
            <span className={styles.propLabel}>正则表达式</span>
            <TextArea
              size="small"
              rows={2}
              placeholder="例如：^\d{6}$"
              value={element.customValidation?.pattern || ''}
              onChange={(e) =>
                onUpdate({
                  customValidation: {
                    pattern: e.target.value,
                    errorMessage: element.customValidation?.errorMessage || '格式不正确',
                  },
                })
              }
            />
          </div>
          <div className={styles.propItem}>
            <span className={styles.propLabel}>错误提示</span>
            <Input
              size="small"
              placeholder="例如：请输入6位数字"
              value={element.customValidation?.errorMessage || ''}
              onChange={(e) =>
                onUpdate({
                  customValidation: {
                    pattern: element.customValidation?.pattern || '',
                    errorMessage: e.target.value,
                  },
                })
              }
            />
          </div>
          <Collapse
            ghost
            size="small"
            style={{ marginBottom: 12 }}
            items={[
              {
                key: '1',
                label: '常用正则示例',
                children: (
                  <div style={{ fontSize: 12, lineHeight: 1.8 }}>
                    <div>• 6位数字：<code>^\d{'{6}'}$</code></div>
                    <div>• 中文姓名：<code>^[\u4e00-\u9fa5]{'{2,4}'}$</code></div>
                    <div>• QQ号：<code>^[1-9]\d{'{4,10}'}$</code></div>
                    <div>• 邮政编码：<code>^\d{'{6}'}$</code></div>
                    <div>• 微信号：<code>^[a-zA-Z][-_a-zA-Z0-9]{'{5,19}'}$</code></div>
                    <div>• 车牌号：<code>^[京津沪渝冀豫云辽黑湘皖鲁豫苏浙陂闽赣鄂桂琐川贵云藏陕甘青宁新]{'{1}'}[A-Z]{'{1}'}[A-Z0-9]{'{5}'}$</code></div>
                  </div>
                ),
              },
            ]}
          />
        </>
      )}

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
    </div>
  );
};
