/**
 * 预览元素注册入口
 */

import { previewElementRegistry } from './registry';

// 导入所有预览元素定义
import { textPreviewDefinition } from './text';
import { imagePreviewDefinition } from './image';
import { formInputPreviewDefinition } from './form-input';
import { formSelectPreviewDefinition } from './form-select';
import { formRadioPreviewDefinition, formCheckboxPreviewDefinition } from './form-radio';
import { submitButtonPreviewDefinition } from './submit-button';
import { linkButtonPreviewDefinition } from './link-button';

// 注册所有预览元素
export function registerAllPreviewElements() {
  // 基础元素
  previewElementRegistry.register(textPreviewDefinition);
  previewElementRegistry.register(imagePreviewDefinition);

  // 表单元素
  previewElementRegistry.register(formInputPreviewDefinition);
  previewElementRegistry.register(formSelectPreviewDefinition);
  previewElementRegistry.register(formRadioPreviewDefinition);
  previewElementRegistry.register(formCheckboxPreviewDefinition);

  // 按钮元素
  previewElementRegistry.register(submitButtonPreviewDefinition);
  previewElementRegistry.register(linkButtonPreviewDefinition);
}

// 导出注册表和类型
export { previewElementRegistry } from './registry';
export type { PreviewElementDefinition } from './registry';
