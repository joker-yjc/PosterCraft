import type { FormRadioElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { FormRadioPreview } from './FormRadioPreview';

export const formRadioPreviewDefinition: PreviewElementDefinition<FormRadioElement> = {
  type: 'form-radio',
  PreviewRenderer: FormRadioPreview,
};

export const formCheckboxPreviewDefinition: PreviewElementDefinition<FormRadioElement> = {
  type: 'form-checkbox',
  PreviewRenderer: FormRadioPreview,
};
