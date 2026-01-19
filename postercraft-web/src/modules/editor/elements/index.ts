/**
 * 元素注册入口
 * 所有元素在此统一注册到 elementRegistry
 */

import { elementRegistry } from './registry';

// 导入所有元素定义
import { textElementDefinition } from './text';
import { imageElementDefinition } from './image';
import { formInputDefinition } from './form-input';
import { formSelectDefinition } from './form-select';
import { formRadioDefinition, formCheckboxDefinition } from './form-radio';
import { submitButtonDefinition } from './submit-button';
import { linkButtonDefinition } from './link-button';

// 注册所有元素
export function registerAllElements() {
  // 基础元素
  elementRegistry.register(textElementDefinition);
  elementRegistry.register(imageElementDefinition);

  // 表单元素
  elementRegistry.register(formInputDefinition);
  elementRegistry.register(formSelectDefinition);
  elementRegistry.register(formRadioDefinition);
  elementRegistry.register(formCheckboxDefinition);

  // 按钮元素
  elementRegistry.register(submitButtonDefinition);
  elementRegistry.register(linkButtonDefinition);
}

// 导出注册表和类型
export { elementRegistry } from './registry';
export type { ElementDefinition } from './registry';

// 导出各元素定义（便于单独使用）
export { textElementDefinition } from './text';
export { imageElementDefinition } from './image';
export { formInputDefinition } from './form-input';
export { formSelectDefinition } from './form-select';
export { formRadioDefinition, formCheckboxDefinition } from './form-radio';
export { submitButtonDefinition } from './submit-button';
export { linkButtonDefinition } from './link-button';
