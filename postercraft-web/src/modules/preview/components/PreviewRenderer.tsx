import { useState, useCallback } from 'react';
import { message } from 'antd';
import type {
  CanvasData,
  Element,
  FormInputElement,
  FormRadioElement,
  FormSelectElement,
  ImageElement,
  SubmitButtonElement,
} from '@/shared/types';
import { previewElementRegistry } from '../elements';
import { validateField } from '@/shared/utils/validation';
import styles from './PreviewRenderer.module.scss';

interface Props {
  canvasData: CanvasData;
  onSubmit?: (data: Record<string, string>) => void;
  responsive?: boolean; // 是否使用响应式宽度
}

export const PreviewRenderer = ({ canvasData, onSubmit, responsive = false }: Props) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { canvas, elements } = canvasData;

  const isFormFieldElement = (
    element: Element
  ): element is FormInputElement | FormSelectElement | FormRadioElement => {
    return (
      element.type === 'form-input' ||
      element.type === 'form-select' ||
      element.type === 'form-radio' ||
      element.type === 'form-checkbox'
    );
  };

  const isBackgroundImage = (element: Element): element is ImageElement => {
    return element.type === 'image' && Boolean((element as ImageElement).isBackground);
  };

  // 更新表单数据
  const handleFieldChange = useCallback((fieldName: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    // 实时校验：找到对应的元素并进行校验
    const element = elements.find(
      (el) => isFormFieldElement(el) && el.fieldName === fieldName
    ) as FormInputElement | FormSelectElement | FormRadioElement | undefined;

    if (element) {
      // 对于表单输入框，进行实时格式校验
      if (element.type === 'form-input') {
        const result = validateField(
          value,
          element.inputType,
          element.required,
          element.customValidation
        );
        if (!result.isValid) {
          setErrors((prev) => ({ ...prev, [fieldName]: result.message || '请填写此项' }));
          return; // 校验失败，保留错误提示
        }
      }
    }

    // 校验通过或不需要校验，清除该字段的错误提示
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  }, [elements]);

  // 验证表单
  const validateForm = useCallback(() => {
    const newErrors: Record<string, string> = {};

    // 遍历所有表单元素，检查必填项和格式
    elements.forEach((element) => {
      if (isFormFieldElement(element)) {
        const value = formData[element.fieldName] || '';

        // 对于表单输入框，进行格式校验
        if (element.type === 'form-input') {
          const result = validateField(
            value,
            element.inputType,
            element.required,
            element.customValidation
          );
          if (!result.isValid) {
            newErrors[element.fieldName] = result.message || '请填写此项';
          }
        }
        // 对于其他表单元素，只检查必填项
        else if (element.required && (!value || value.trim() === '')) {
          newErrors[element.fieldName] = '请填写此项';
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [elements, formData]);

  // 提交表单
  const handleSubmit = useCallback(
    async (buttonElement: SubmitButtonElement) => {
      // 验证表单
      if (!validateForm()) {
        message.error('请填写所有必填项');
        return;
      }

      const { apiConfig, successMessage } = buttonElement;

      // 如果配置了接口，则调用接口
      if (apiConfig?.url) {
        try {
          const response = await fetch(apiConfig.url, {
            method: apiConfig.method || 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...apiConfig.headers,
            },
            body: JSON.stringify(formData),
          });

          if (!response.ok) {
            throw new Error(`请求失败: ${response.status}`);
          }

          const result = await response.json();
          console.log('API response:', result);
          message.success(successMessage || '提交成功！');

          if (onSubmit) {
            onSubmit(formData);
          }
        } catch (error: unknown) {
          const err = error instanceof Error ? error : new Error('提交失败');
          console.error('Submit error:', err);
          message.error(`提交失败: ${err.message}`);
        }
      } else {
        // 未配置接口，仅显示提示
        console.log('Form submitted:', formData);
        message.success(successMessage || '提交成功！');

        if (onSubmit) {
          onSubmit(formData);
        }
      }
    },
    [formData, onSubmit, validateForm]
  );

  // 排序元素，背景图片排在最后
  const sortedElements = [...elements].sort((a, b) => {
    // 背景图片放到最前面
    if (isBackgroundImage(a)) return -1;
    if (isBackgroundImage(b)) return 1;
    return a.zIndex - b.zIndex;
  });

  return (
    <div
      className={styles.canvas}
      style={{
        width: responsive ? '100%' : canvas.width,
        height: canvas.height,
        background: canvas.background,
      }}
    >
      {sortedElements.map((element) => {
        if (!element.visible) return null;

        const definition = previewElementRegistry.get(element.type);
        if (!definition) {
          console.warn(`No preview renderer found for element type: ${element.type}`);
          return null;
        }

        const Renderer = definition.PreviewRenderer;
        const fieldName = isFormFieldElement(element) ? element.fieldName : undefined;
        const error = fieldName ? errors[fieldName] : undefined;
        return (
          <Renderer
            key={element.id}
            element={element}
            formData={formData}
            onFieldChange={handleFieldChange}
            onSubmit={handleSubmit}
            error={error}
          />
        );
      })}
    </div>
  );
};
