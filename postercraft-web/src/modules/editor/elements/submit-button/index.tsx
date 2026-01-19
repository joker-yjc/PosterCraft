import { SendOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { SubmitButtonElement } from '@/shared/types';
import { DEFAULT_BUTTON_STYLE } from '@/shared/constants';
import type { ElementDefinition } from '../registry';
import { ButtonRenderer } from './ButtonRenderer';
import { SubmitButtonPropertyPanel } from './SubmitButtonPropertyPanel';

export const submitButtonDefinition: ElementDefinition<SubmitButtonElement> = {
  type: 'submit-button',
  label: '提交按钮',
  icon: <SendOutlined />,
  category: 'button',
  defaultSize: { width: 300, height: 48 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `submit_${nanoid(8)}`,
    type: 'submit-button',
    name: '提交按钮',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 48 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    text: '立即提交',
    style: { ...DEFAULT_BUTTON_STYLE },
    successMessage: '提交成功！',
    apiConfig: {
      url: '',
      method: 'POST',
      headers: {},
    },
    ...overrides,
  }),

  Renderer: ButtonRenderer,
  PropertyPanel: SubmitButtonPropertyPanel,
};
