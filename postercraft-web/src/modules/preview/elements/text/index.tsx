import type { TextElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { TextPreview } from './TextPreview';

export const textPreviewDefinition: PreviewElementDefinition<TextElement> = {
  type: 'text',
  PreviewRenderer: TextPreview,
};
