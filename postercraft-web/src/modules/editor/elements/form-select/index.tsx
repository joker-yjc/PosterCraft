import { DownSquareOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { FormSelectElement } from '@/shared/types';
import { DEFAULT_SELECT_STYLE } from '@/shared/constants';
import type { ElementDefinition } from '../registry';
import { FormSelectRenderer } from './FormSelectRenderer';
import { FormSelectPropertyPanel } from './FormSelectPropertyPanel';

export const formSelectDefinition: ElementDefinition<FormSelectElement> = {
  type: 'form-select',
  label: '下拉选择',
  icon: <DownSquareOutlined />,
  category: 'form',
  defaultSize: { width: 300, height: 44 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `select_${nanoid(8)}`,
    type: 'form-select',
    name: '下拉选择',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 44 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    fieldName: `field_${nanoid(4)}`,
    placeholder: '请选择',
    options: [
      { label: '选项1', value: 'option1' },
      { label: '选项2', value: 'option2' },
    ],
    required: false,
    dataSource: {
      type: 'manual',
      manualOptions: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
    style: DEFAULT_SELECT_STYLE,
    ...overrides,
  }),

  Renderer: FormSelectRenderer,
  PropertyPanel: FormSelectPropertyPanel,
};
