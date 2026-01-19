import type { SubmitButtonElement } from '@/shared/types';
import type { PreviewElementDefinition } from '../registry';
import { SubmitButtonPreview } from './SubmitButtonPreview';

export const submitButtonPreviewDefinition: PreviewElementDefinition<SubmitButtonElement> = {
  type: 'submit-button',
  PreviewRenderer: SubmitButtonPreview,
};
