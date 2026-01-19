import {
  PictureOutlined,
  FontSizeOutlined,
  FormOutlined,
  SelectOutlined,
  CheckCircleOutlined,
  CheckSquareOutlined,
  SendOutlined,
  LinkOutlined,
} from '@ant-design/icons';
import type { ElementType } from '../types';

/**
 * 根据元素类型返回对应的图标
 */
export const getElementIcon = (type: ElementType) => {
  switch (type) {
    case 'image':
      return <PictureOutlined />;
    case 'text':
      return <FontSizeOutlined />;
    case 'form-input':
      return <FormOutlined />;
    case 'form-select':
      return <SelectOutlined />;
    case 'form-radio':
      return <CheckCircleOutlined />;
    case 'form-checkbox':
      return <CheckSquareOutlined />;
    case 'submit-button':
      return <SendOutlined />;
    case 'link-button':
      return <LinkOutlined />;
    default:
      return <FormOutlined />;
  }
};

/**
 * 获取元素类型的显示名称
 */
export const getElementTypeName = (type: ElementType): string => {
  const typeNames: Record<ElementType, string> = {
    image: '图片',
    text: '文本',
    'form-input': '输入框',
    'form-select': '下拉选择',
    'form-radio': '单选框',
    'form-checkbox': '多选框',
    'submit-button': '提交按钮',
    'link-button': '链接按钮',
  };
  return typeNames[type] || type;
};
