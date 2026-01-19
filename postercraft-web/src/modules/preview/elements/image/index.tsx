import type { ImageElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { ImagePreview } from './ImagePreview';

export const imagePreviewDefinition: PreviewElementDefinition<ImageElement> = {
  type: 'image',
  PreviewRenderer: ImagePreview,
};
