import type { FormInputElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { FormInputPreview } from './FormInputPreview';

export const formInputPreviewDefinition: PreviewElementDefinition<FormInputElement> = {
  type: 'form-input',
  PreviewRenderer: FormInputPreview,
};
