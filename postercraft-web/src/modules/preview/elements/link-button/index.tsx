import type { LinkButtonElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { LinkButtonPreview } from './LinkButtonPreview';

export const linkButtonPreviewDefinition: PreviewElementDefinition<LinkButtonElement> = {
  type: 'link-button',
  PreviewRenderer: LinkButtonPreview,
};
