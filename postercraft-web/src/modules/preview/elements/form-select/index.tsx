import type { FormSelectElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { FormSelectPreview } from './FormSelectPreview';

export const formSelectPreviewDefinition: PreviewElementDefinition<FormSelectElement> = {
  type: 'form-select',
  PreviewRenderer: FormSelectPreview,
};
