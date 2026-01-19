import { FontSizeOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { TextElement } from '@/shared/types';
import { DEFAULT_TEXT_STYLE } from '@/shared/constants';
import type { ElementDefinition } from '../registry';
import { TextRenderer } from './TextRenderer';
import { TextPropertyPanel } from './TextPropertyPanel';

export const textElementDefinition: ElementDefinition<TextElement> = {
  type: 'text',
  label: '文字',
  icon: <FontSizeOutlined />,
  category: 'basic',
  defaultSize: { width: 200, height: 40 },
  rotatable: true,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `text_${nanoid(8)}`,
    type: 'text',
    name: '文字',
    position: { x: 50, y: 50 },
    size: { width: 200, height: 40 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    content: '双击编辑文字',
    font: { ...DEFAULT_TEXT_STYLE },
    ...overrides,
  }),

  Renderer: TextRenderer,
  PropertyPanel: TextPropertyPanel,
};
