import { FormOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { FormInputElement } from '@/shared/types';
import { DEFAULT_INPUT_STYLE } from '@/shared/constants';
import type { ElementDefinition } from '../registry';
import { FormInputRenderer } from './FormInputRenderer';
import { FormInputPropertyPanel } from './FormInputPropertyPanel';

export const formInputDefinition: ElementDefinition<FormInputElement> = {
  type: 'form-input',
  label: '输入框',
  icon: <FormOutlined />,
  category: 'form',
  defaultSize: { width: 300, height: 44 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `input_${nanoid(8)}`,
    type: 'form-input',
    name: '输入框',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 44 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    fieldName: `field_${nanoid(4)}`,
    inputType: 'text',
    placeholder: '请输入',
    required: false,
    style: { ...DEFAULT_INPUT_STYLE },
    ...overrides,
  }),

  Renderer: FormInputRenderer,
  PropertyPanel: FormInputPropertyPanel,
};
