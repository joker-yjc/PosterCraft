import { useMemo } from 'react';
import type { ComponentType } from 'react';
import { Input, InputNumber, Slider, ColorPicker, Collapse, List, Space, Button, Tooltip, Popconfirm } from 'antd';
import {
  EyeOutlined,
  EyeInvisibleOutlined,
  LockOutlined,
  UnlockOutlined,
  DeleteOutlined,
  CopyOutlined,
  VerticalAlignTopOutlined,
  VerticalAlignBottomOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import type { Element } from '@/shared/types';
import { DEFAULT_COLORS } from '@/shared/constants';
import { useEditorStore } from '../../store/editorStore';
import { elementRegistry } from '../../elements';
import { getElementIcon } from '@/shared/utils/elementIcons';
import styles from './PropertyPanel.module.scss';

export const PropertyPanel = () => {
  const {
    elements,
    selectedIds,
    background,
    setBackground,
    updateElement,
    deleteElement,
    duplicateElement,
    moveElement,
    selectElement,
    saveToHistory,
  } = useEditorStore();

  const selectedElement = useMemo(() => {
    if (selectedIds.length !== 1) return null;
    return elements.find((el) => el.id === selectedIds[0]) || null;
  }, [elements, selectedIds]);

  // 更新元素并保存历史
  const handleUpdate = (updates: Partial<Element>) => {
    if (!selectedElement) return;
    updateElement(selectedElement.id, updates);
  };

  const handleUpdateWithHistory = (updates: Partial<Element>) => {
    if (!selectedElement) return;
    updateElement(selectedElement.id, updates);
    saveToHistory();
  };

  // 渲染画布属性
  const renderCanvasProps = () => (
    <div className={styles.propItem}>
      <span className={styles.propLabel}>背景色</span>
      <ColorPicker
        value={background}
        onChange={(color) => setBackground(color.toHexString())}
        presets={[{ label: '常用颜色', colors: DEFAULT_COLORS }]}
      />
    </div>
  );

  // 渲染基础属性
  const renderBaseProps = () => {
    if (!selectedElement) return null;

    return (
      <>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>名称</span>
          <Input
            size="small"
            value={selectedElement.name}
            onChange={(e) => handleUpdate({ name: e.target.value })}
            onBlur={() => saveToHistory()}
          />
        </div>
        <div className={styles.propRow}>
          <div className={styles.propItem}>
            <span className={styles.propLabel}>X</span>
            <InputNumber
              size="small"
              value={selectedElement.position.x}
              onChange={(val) =>
                handleUpdateWithHistory({
                  position: { ...selectedElement.position, x: val || 0 },
                })
              }
            />
          </div>
          <div className={styles.propItem}>
            <span className={styles.propLabel}>Y</span>
            <InputNumber
              size="small"
              value={selectedElement.position.y}
              onChange={(val) =>
                handleUpdateWithHistory({
                  position: { ...selectedElement.position, y: val || 0 },
                })
              }
            />
          </div>
        </div>
        <div className={styles.propRow}>
          <div className={styles.propItem}>
            <span className={styles.propLabel}>宽</span>
            <InputNumber
              size="small"
              min={20}
              value={selectedElement.size.width}
              onChange={(val) =>
                handleUpdateWithHistory({
                  size: { ...selectedElement.size, width: val || 20 },
                })
              }
            />
          </div>
          <div className={styles.propItem}>
            <span className={styles.propLabel}>高</span>
            <InputNumber
              size="small"
              min={20}
              value={selectedElement.size.height}
              onChange={(val) =>
                handleUpdateWithHistory({
                  size: { ...selectedElement.size, height: val || 20 },
                })
              }
            />
          </div>
        </div>
        <div className={styles.propItem}>
          <span className={styles.propLabel}>透明度</span>
          <Slider
            min={0}
            max={1}
            step={0.1}
            value={selectedElement.opacity}
            onChange={(val) => handleUpdate({ opacity: val })}
            onChangeComplete={() => saveToHistory()}
            style={{ flex: 1 }}
          />
        </div>
      </>
    );
  };

  // 从注册表获取元素专属属性面板
  const renderElementPropertyPanel = () => {
    if (!selectedElement) return null

    const definition = elementRegistry.get(selectedElement.type);
    if (!definition?.PropertyPanel) return null;

    const Panel = definition.PropertyPanel as ComponentType<{
      element: Element;
      onUpdate: (updates: Partial<Element>) => void;
    }>;
    return (
      <Panel
        element={selectedElement}
        onUpdate={(updates) => {
          handleUpdate(updates);
          saveToHistory();
        }}
      />
    );
  };

  // 渲染图层列表
  const renderLayerList = () => {
    // 图层列表（倒序显示，最上层在最上面）
    const reversedElements = [...elements].reverse();

    // 获取元素显示名称
    const getElementDisplayName = (element: Element) => {
      return element.name || `${element.type} ${element.id.slice(-4)}`;
    };

    // 切换可见性
    const toggleVisible = (id: string, visible: boolean) => {
      updateElement(id, { visible: !visible });
      saveToHistory();
    };

    // 切换锁定
    const toggleLocked = (id: string, locked: boolean) => {
      updateElement(id, { locked: !locked });
      saveToHistory();
    };

    return (
      <List
        className={styles.layerList}
        size="small"
        dataSource={reversedElements}
        renderItem={(element) => {
          const isSelected = selectedIds.includes(element.id);
          const displayName = getElementDisplayName(element);

          return (
            <List.Item
              className={`${styles.layerItem} ${isSelected ? styles.selected : ''} ${!element.visible ? styles.hidden : ''
                }`}
              onClick={() => !element.locked && selectElement(element.id)}
            >
              <div className={styles.layerContent}>
                {/* 元素图标和名称 */}
                <div className={styles.layerLeft}>
                  <span className={styles.layerIcon}>{getElementIcon(element.type)}</span>
                  <span
                    className={styles.layerName}
                    style={{
                      opacity: element.visible ? 1 : 0.5,
                      textDecoration: !element.visible ? 'line-through' : 'none',
                    }}
                  >
                    {displayName}
                  </span>
                </div>

                {/* 操作按钮 */}
                <div className={styles.layerRight} onClick={(e) => e.stopPropagation()}>
                  <Space size={2}>
                    {/* 图层排序 */}
                    <Tooltip title="置顶">
                      <Button
                        type="text"
                        size="small"
                        icon={<VerticalAlignTopOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveElement(element.id, 'top');
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>
                    <Tooltip title="上移">
                      <Button
                        type="text"
                        size="small"
                        icon={<ArrowUpOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveElement(element.id, 'up');
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>
                    <Tooltip title="下移">
                      <Button
                        type="text"
                        size="small"
                        icon={<ArrowDownOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveElement(element.id, 'down');
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>
                    <Tooltip title="置底">
                      <Button
                        type="text"
                        size="small"
                        icon={<VerticalAlignBottomOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveElement(element.id, 'bottom');
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>

                    {/* 显示/隐藏 */}
                    <Tooltip title={element.visible ? '隐藏' : '显示'}>
                      <Button
                        type="text"
                        size="small"
                        icon={element.visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVisible(element.id, element.visible);
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>

                    {/* 锁定/解锁 */}
                    <Tooltip title={element.locked ? '解锁' : '锁定'}>
                      <Button
                        type="text"
                        size="small"
                        icon={element.locked ? <LockOutlined /> : <UnlockOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLocked(element.id, element.locked);
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>

                    {/* 复制 */}
                    <Tooltip title="复制">
                      <Button
                        type="text"
                        size="small"
                        icon={<CopyOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          duplicateElement(element.id);
                        }}
                        className={styles.layerBtn}
                      />
                    </Tooltip>

                    {/* 删除 */}
                    <Popconfirm
                      title="确定删除此元素？"
                      onConfirm={() => deleteElement(element.id)}
                      okText="确定"
                      cancelText="取消"
                      placement="topRight"
                    >
                      <Tooltip title="删除">
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={(e) => e.stopPropagation()}
                          className={styles.layerBtn}
                        />
                      </Tooltip>
                    </Popconfirm>
                  </Space>
                </div>
              </div>
            </List.Item>
          );
        }}
      />
    );
  };

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <span>属性</span>
      </div>
      <div className={styles.content}>

        {/* 画布属性 */}
        <Collapse
          defaultActiveKey={['canvas']}
          ghost
          items={[
            {
              key: 'canvas',
              label: '画布属性',
              children: renderCanvasProps(),
            },
          ]}
        />



        {/* 元素属性 - 仅当选中元素时显示 */}
        {selectedElement && (
          <>
            <Collapse
              defaultActiveKey={['basic']}
              ghost
              items={[
                {
                  key: 'basic',
                  label: '基础属性',
                  children: renderBaseProps(),
                },
              ]}
            />
            {elementRegistry.get(selectedElement.type)?.PropertyPanel && (
              <Collapse
                defaultActiveKey={['element']}
                ghost
                items={[
                  {
                    key: 'element',
                    label: '元素属性',
                    children: renderElementPropertyPanel(),
                  },
                ]}
              />
            )}
          </>
        )}

        {/* 图层列表 - 始终显示 */}
        <Collapse
          defaultActiveKey={['layers']}
          ghost
          items={[
            {
              key: 'layers',
              label: `图层 (${elements.length})`,
              children: elements.length > 0 ? renderLayerList() : (
                <div className={styles.emptyHint}>
                  画布中暂无元素
                </div>
              ),
            },
          ]}
        />

        {/* 未选中元素时的提示 */}
        {!selectedElement && (
          <div className={styles.hint}>选择元素以编辑属性</div>
        )}
      </div>
    </aside>
  );
};
