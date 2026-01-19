import { PictureOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { ImageElement } from '@/shared/types';
import type { ElementDefinition } from '../registry';
import { ImageRenderer } from './ImageRenderer';
import { ImagePropertyPanel } from './ImagePropertyPanel';

export const imageElementDefinition: ElementDefinition<ImageElement> = {
  type: 'image',
  label: '图片',
  icon: <PictureOutlined />,
  category: 'basic',
  defaultSize: { width: 200, height: 200 },
  rotatable: true,
  resizable: true,
  keepAspectRatio: false,

  createDefault: (overrides = {}) => ({
    id: `img_${nanoid(8)}`,
    type: 'image',
    name: '图片',
    position: { x: 50, y: 50 },
    size: { width: 200, height: 200 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    src: '',
    fit: 'contain',
    isBackground: false,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    ...overrides,
  }),

  Renderer: ImageRenderer,
  PropertyPanel: ImagePropertyPanel,
};
