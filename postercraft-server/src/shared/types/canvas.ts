// Canvas 数据结构类型定义

// 画布预设尺寸枚举
export type CanvasPreset =
  | 'phone-poster' // 手机海报 375x667
  | 'phone-long' // 手机长图 375x812
  | 'wechat-cover' // 公众号首图 900x383
  | 'wechat-article' // 公众号文章配图 750x1334
  | 'moments-square' // 朋友圈方图 1080x1080
  | 'moments-poster' // 朋友圈海报 750x1334
  | 'ecommerce-main' // 电商主图 800x800
  | 'ecommerce-detail' // 电商详情 750x1000
  | 'custom'; // 自定义

export interface CanvasData {
  version: string;
  canvas: {
    width: number;
    height: number;
    background: string;
    preset?: CanvasPreset; // 画布预设类型
  };
  elements: Element[];
}

// 元素类型枚举
export type ElementType =
  | 'image'
  | 'text'
  | 'form-input'
  | 'form-select'
  | 'form-radio'
  | 'form-checkbox'
  | 'submit-button'
  | 'link-button';

// 元素基础类型
export interface BaseElement {
  id: string;
  type: ElementType;
  name: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  zIndex: number;
}

// 图片元素
export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  fit: 'contain' | 'cover' | 'fill';
  /** 背景模式 */
  isBackground?: boolean;
  /** 背景重复方式 */
  backgroundRepeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  /** 背景尺寸 */
  backgroundSize?: 'auto' | 'cover' | 'contain';
}

// 文字元素
export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  font: {
    family: string;
    size: number;
    color: string;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    align: 'left' | 'center' | 'right';
    lineHeight: number;
    letterSpacing: number;
    direction: 'horizontal' | 'vertical';
  };
}

// 自定义校验配置
export interface CustomValidation {
  pattern: string; // 正则表达式（字符串形式）
  errorMessage: string; // 自定义错误提示
}

// 表单输入框
export interface FormInputElement extends BaseElement {
  type: 'form-input';
  fieldName: string;
  inputType:
    | 'text'
    | 'phone'
    | 'email'
    | 'url'
    | 'number'
    | 'idcard'
    | 'custom';
  placeholder: string;
  required: boolean;
  customValidation?: CustomValidation; // 自定义校验配置（inputType为custom时使用）
  style: {
    borderColor: string;
    borderRadius: number;
    backgroundColor: string;
    textColor: string;
    placeholderColor: string;
    fontSize: number;
  };
}

// 数据源配置
export interface DataSourceConfig {
  type: 'manual' | 'api'; // 手动添加 或 接口获取
  // 手动添加的选项
  manualOptions?: { label: string; value: string }[];
  // 接口配置
  apiConfig?: {
    url: string; // 接口地址
    method?: 'GET' | 'POST'; // 请求方法
    params?: Record<string, unknown>; // 请求参数
    /** 数据映射配置 */
    dataMapping?: {
      /** 响应数据路径，如 'data.list' */
      dataPath?: string;
      /** label 字段名，如 'name' */
      labelField: string;
      /** value 字段名，如 'id' */
      valueField: string;
    };
  };
}

// 表单下拉选择
export interface FormSelectElement extends BaseElement {
  type: 'form-select';
  fieldName: string;
  placeholder: string;
  options: { label: string; value: string }[];
  required: boolean;
  /** 数据源配置 */
  dataSource: DataSourceConfig;
  style: {
    borderColor: string;
    borderRadius: number;
    backgroundColor: string;
    textColor: string;
    placeholderColor?: string;
  };
}

// 表单单选/多选
export interface FormRadioElement extends BaseElement {
  type: 'form-radio' | 'form-checkbox';
  fieldName: string;
  options: { label: string; value: string }[];
  required: boolean;
  layout: 'horizontal' | 'vertical';
  /** 数据源配置 */
  dataSource: DataSourceConfig;
  style: {
    textColor: string;
    activeColor: string;
    font?: {
      family: string;
      size: number;
      bold: boolean;
      italic: boolean;
      underline: boolean;
    };
    fontSize?: number;
    fontFamily?: string;
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
  };
}

// 提交按钮
export interface SubmitButtonElement extends BaseElement {
  type: 'submit-button';
  text: string;
  style: {
    backgroundColor: string;
    textColor: string;
    borderRadius: number;
    fontSize: number;
  };
  successMessage: string;
  /** 接口配置（可选，不配置则仅显示提示） */
  apiConfig?: {
    url: string; // 接口地址
    method?: 'POST' | 'PUT'; // 请求方法
    headers?: Record<string, string>; // 自定义请求头
  };
}

// 跳转按钮
export interface LinkButtonElement extends BaseElement {
  type: 'link-button';
  text: string;
  linkUrl: string;
  openInNewTab: boolean;
  style: {
    backgroundColor: string;
    textColor: string;
    borderRadius: number;
    fontSize: number;
  };
}

// 所有元素类型联合
export type Element =
  | ImageElement
  | TextElement
  | FormInputElement
  | FormSelectElement
  | FormRadioElement
  | SubmitButtonElement
  | LinkButtonElement;
