import { UnorderedListOutlined, CheckSquareOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { FormRadioElement } from '@/shared/types';
import type { ElementDefinition } from '../registry';
import { FormRadioRenderer } from './FormRadioRenderer';
import { FormRadioPropertyPanel } from './FormRadioPropertyPanel';

// 单选定义
export const formRadioDefinition: ElementDefinition<FormRadioElement> = {
  type: 'form-radio',
  label: '单选',
  icon: <UnorderedListOutlined />,
  category: 'form',
  defaultSize: { width: 300, height: 80 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `radio_${nanoid(8)}`,
    type: 'form-radio',
    name: '单选',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 30 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    fieldName: `field_${nanoid(4)}`,
    options: [
      { label: '选项1', value: 'option1' },
      { label: '选项2', value: 'option2' },
    ],
    required: false,
    layout: 'horizontal',
    dataSource: {
      type: 'manual',
      manualOptions: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
    style: {
      textColor: '#333333',
      activeColor: '#667eea',
      font: {
        family: 'PingFang SC',
        size: 14,
        bold: false,
        italic: false,
        underline: false,
      },
    },
    ...overrides,
  }),

  Renderer: FormRadioRenderer,
  PropertyPanel: FormRadioPropertyPanel,
};

// 多选定义
export const formCheckboxDefinition: ElementDefinition<FormRadioElement> = {
  type: 'form-checkbox',
  label: '多选',
  icon: <CheckSquareOutlined />,
  category: 'form',
  defaultSize: { width: 300, height: 80 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `checkbox_${nanoid(8)}`,
    type: 'form-checkbox',
    name: '多选',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 80 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    fieldName: `field_${nanoid(4)}`,
    options: [
      { label: '选项1', value: 'option1' },
      { label: '选项2', value: 'option2' },
    ],
    required: false,
    layout: 'vertical',
    dataSource: {
      type: 'manual',
      manualOptions: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
    style: {
      textColor: '#333333',
      activeColor: '#667eea',
      font: {
        family: 'PingFang SC',
        size: 14,
        bold: false,
        italic: false,
        underline: false,
      },
    },
    ...overrides,
  }),

  Renderer: FormRadioRenderer,
  PropertyPanel: FormRadioPropertyPanel,
};
