import { Tabs } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';
import { useEditorStore } from '../../store/editorStore';
import { elementRegistry } from '../../elements';
import type { ElementDefinition } from '../../elements';
import { AssetPanel } from './AssetPanel';
import styles from './ElementPanel.module.scss';

export const ElementPanel = () => {
  const { addElement, canvasSize } = useEditorStore();

  // 计算元素居中位置
  const getCenterPosition = (width: number, height: number) => ({
    x: Math.round((canvasSize.width - width) / 2),
    y: Math.round((canvasSize.height - height) / 2),
  });

  // 处理添加元素
  const handleAddElement = (definition: ElementDefinition) => {
    // 图片元素需要特殊处理（选择文件）
    if (definition.type === 'image') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const src = ev.target?.result as string;
            const element = definition.createDefault({
              src,
              position: getCenterPosition(definition.defaultSize.width, definition.defaultSize.height),
            });
            addElement(element);
          };
          reader.readAsDataURL(file);
        }
      };
      input.click();
      return;
    }

    // 其他元素直接创建
    const element = definition.createDefault({
      position: getCenterPosition(definition.defaultSize.width, definition.defaultSize.height),
    });
    addElement(element);
  };

  // 渲染元素列表
  const renderElementList = (definitions: ElementDefinition[]) => (
    <div className={styles.elementGrid}>
      {definitions.map((def) => (
        <div
          key={def.type}
          className={styles.elementItem}
          onClick={() => handleAddElement(def)}
        >
          <div className={styles.elementIcon}>{def.icon}</div>
          <span className={styles.elementLabel}>{def.label}</span>
        </div>
      ))}
    </div>
  );

  const tabItems = [
    {
      key: 'basic',
      label: '基础',
      children: renderElementList(elementRegistry.getByCategory('basic')),
    },
    {
      key: 'form',
      label: '表单',
      children: renderElementList(elementRegistry.getByCategory('form')),
    },
    {
      key: 'button',
      label: '按钮',
      children: renderElementList(elementRegistry.getByCategory('button')),
    },
    {
      key: 'assets',
      label: '素材',
      children: <AssetPanel />,
    },
  ];

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <AppstoreOutlined />
        <span>元素</span>
      </div>
      <Tabs items={tabItems} className={styles.tabs} centered size="small" />
    </aside>
  );
};
