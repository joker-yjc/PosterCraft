import type { ReactNode } from 'react';
import type { Element, ElementType } from '@/shared/types';

/**
 * 元素定义接口 - 所有元素类型都需要实现此接口
 */
export interface ElementDefinition<T extends Element = Element> {
  /** 元素类型标识 */
  type: ElementType;

  /** 显示名称 */
  label: string;

  /** 图标组件 */
  icon: ReactNode;

  /** 分类：基础 | 表单 | 按钮 */
  category: 'basic' | 'form' | 'button';

  /** 创建元素的默认数据 */
  createDefault: (overrides?: Partial<T>) => T;

  /** Canvas 渲染器组件 */
  Renderer: React.ComponentType<{
    element: T;
    isSelected: boolean;
  }>;

  /** 属性面板组件（可选，不提供则使用通用面板） */
  PropertyPanel?: React.ComponentType<{
    element: T;
    onUpdate: (updates: Partial<T>) => void;
  }>;

  /** 元素的默认尺寸 */
  defaultSize: { width: number; height: number };

  /** 是否支持旋转（默认 true） */
  rotatable?: boolean;

  /** 是否支持缩放（默认 true） */
  resizable?: boolean;

  /** 缩放时保持比例（默认 false） */
  keepAspectRatio?: boolean;
}

/**
 * 元素注册表
 */
class ElementRegistry {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private definitions: Map<ElementType, ElementDefinition<any>> = new Map();

  /** 注册元素定义 */
  register<T extends Element>(definition: ElementDefinition<T>) {
    this.definitions.set(definition.type, definition);
  }

  /** 获取元素定义 */
  get<T extends Element = Element>(type: ElementType): ElementDefinition<T> | undefined {
    return this.definitions.get(type) as ElementDefinition<T> | undefined;
  }

  /** 获取所有元素定义 */
  getAll(): ElementDefinition[] {
    return Array.from(this.definitions.values());
  }

  /** 按分类获取元素定义 */
  getByCategory(category: 'basic' | 'form' | 'button'): ElementDefinition[] {
    return this.getAll().filter((def) => def.category === category);
  }

  /** 创建元素实例 */
  createElement(type: ElementType, overrides?: Record<string, unknown>): Element | null {
    const definition = this.get(type);
    if (!definition) {
      console.warn(`Unknown element type: ${type}`);
      return null;
    }
    return definition.createDefault(overrides as Partial<Element>);
  }
}

// 全局单例
export const elementRegistry = new ElementRegistry();
