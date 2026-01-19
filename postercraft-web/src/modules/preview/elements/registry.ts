import type { Element } from '@/shared/types';
import type { SubmitButtonElement } from '@/shared/types';

/**
 * 预览元素定义接口
 */
export interface PreviewElementDefinition<T extends Element = Element> {
  type: T['type'];

  /** 预览渲染组件 */
  PreviewRenderer: React.ComponentType<{
    element: T;
    formData?: Record<string, string>;
    onFieldChange?: (fieldName: string, value: string) => void;
    onSubmit?: (buttonElement: SubmitButtonElement) => void;
    error?: string; // 验证错误信息
  }>;
}

/**
 * 预览元素注册表
 */
class PreviewElementRegistry {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private definitions: Map<string, PreviewElementDefinition<any>> = new Map();

  register<T extends Element>(definition: PreviewElementDefinition<T>) {
    this.definitions.set(definition.type, definition);
  }

  get<T extends Element = Element>(type: string): PreviewElementDefinition<T> | undefined {
    return this.definitions.get(type) as PreviewElementDefinition<T> | undefined;
  }

  getAll(): PreviewElementDefinition[] {
    return Array.from(this.definitions.values());
  }
}

export const previewElementRegistry = new PreviewElementRegistry();
