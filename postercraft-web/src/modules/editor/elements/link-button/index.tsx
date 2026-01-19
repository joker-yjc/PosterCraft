import { LinkOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';
import type { LinkButtonElement } from '@/shared/types';
import { DEFAULT_LINK_BUTTON_STYLE } from '@/shared/constants';
import type { ElementDefinition } from '../registry';
import { ButtonRenderer } from '../submit-button/ButtonRenderer';
import { LinkButtonPropertyPanel } from './LinkButtonPropertyPanel';

export const linkButtonDefinition: ElementDefinition<LinkButtonElement> = {
  type: 'link-button',
  label: '跳转按钮',
  icon: <LinkOutlined />,
  category: 'button',
  defaultSize: { width: 300, height: 48 },
  rotatable: false,
  resizable: true,

  createDefault: (overrides = {}) => ({
    id: `link_${nanoid(8)}`,
    type: 'link-button',
    name: '跳转按钮',
    position: { x: 50, y: 50 },
    size: { width: 300, height: 48 },
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    zIndex: 0,
    text: '了解更多',
    linkUrl: '',
    openInNewTab: true,
    style: { ...DEFAULT_LINK_BUTTON_STYLE },
    ...overrides,
  }),

  Renderer: ButtonRenderer,
  PropertyPanel: LinkButtonPropertyPanel,
};
