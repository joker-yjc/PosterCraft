/**
 * 表单校验工具
 */

export interface ValidationRule {
  required?: boolean;
  pattern?: RegExp;
  message: string;
  validator?: (value: string) => boolean;
}

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

/**
 * 手机号校验（中国大陆）
 */
export const phonePattern = /^1[3-9]\d{9}$/;

/**
 * 邮箱校验
 */
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * URL 校验
 */
export const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;

/**
 * 身份证号校验（简单版，只校验格式）
 */
export const idCardPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/;

/**
 * 验证手机号
 */
export function validatePhone(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请输入手机号' };
  }

  if (!phonePattern.test(value)) {
    return { isValid: false, message: '请输入正确的手机号格式' };
  }

  return { isValid: true };
}

/**
 * 验证邮箱
 */
export function validateEmail(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请输入邮箱' };
  }

  if (!emailPattern.test(value)) {
    return { isValid: false, message: '请输入正确的邮箱格式' };
  }

  return { isValid: true };
}

/**
 * 验证 URL
 */
export function validateUrl(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请输入网址' };
  }

  if (!urlPattern.test(value)) {
    return { isValid: false, message: '请输入正确的网址格式' };
  }

  return { isValid: true };
}

/**
 * 验证身份证号
 */
export function validateIdCard(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请输入身份证号' };
  }

  if (!idCardPattern.test(value)) {
    return { isValid: false, message: '请输入正确的身份证号格式' };
  }

  return { isValid: true };
}

/**
 * 验证数字
 */
export function validateNumber(value: string, min?: number, max?: number): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请输入数字' };
  }

  const num = Number(value);
  if (isNaN(num)) {
    return { isValid: false, message: '请输入有效的数字' };
  }

  if (min !== undefined && num < min) {
    return { isValid: false, message: `数字不能小于 ${min}` };
  }

  if (max !== undefined && num > max) {
    return { isValid: false, message: `数字不能大于 ${max}` };
  }

  return { isValid: true };
}

/**
 * 验证自定义正则
 */
export function validateCustomPattern(
  value: string,
  pattern: string,
  errorMessage: string
): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, message: '请填写此项' };
  }

  try {
    const regex = new RegExp(pattern);
    if (!regex.test(value)) {
      return { isValid: false, message: errorMessage || '格式不正确' };
    }
  } catch (error) {
    console.error('Invalid regex pattern:', pattern, error);
    return { isValid: false, message: '正则表达式配置错误' };
  }

  return { isValid: true };
}

/**
 * 通用表单字段验证
 */
export function validateField(
  value: string,
  inputType: string,
  required: boolean = false,
  customValidation?: { pattern: string; errorMessage: string }
): ValidationResult {
  // 检查必填
  if (required && (!value || value.trim() === '')) {
    return { isValid: false, message: '请填写此项' };
  }

  // 如果非必填且为空，则通过
  if (!required && (!value || value.trim() === '')) {
    return { isValid: true };
  }

  // 根据输入类型进行格式校验
  switch (inputType) {
    case 'phone':
      return validatePhone(value);
    case 'email':
      return validateEmail(value);
    case 'url':
      return validateUrl(value);
    case 'idcard':
      return validateIdCard(value);
    case 'number':
      return validateNumber(value);
    case 'custom':
      // 自定义正则校验
      if (customValidation) {
        return validateCustomPattern(
          value,
          customValidation.pattern,
          customValidation.errorMessage
        );
      }
      return { isValid: true };
    case 'text':
    default:
      return { isValid: true };
  }
}
