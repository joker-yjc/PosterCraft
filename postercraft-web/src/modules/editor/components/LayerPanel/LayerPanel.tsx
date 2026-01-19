import { useState } from 'react';
import { List, Typography, Space, Button, Tooltip, Input, Popconfirm } from 'antd';
import {
  EyeOutlined,
  EyeInvisibleOutlined,
  LockOutlined,
  UnlockOutlined,
  DeleteOutlined,
  CopyOutlined,
  EditOutlined,
  VerticalAlignTopOutlined,
  VerticalAlignBottomOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { useEditorStore } from '../../store/editorStore';
import { getElementIcon } from '@/shared/utils/elementIcons';
import styles from './LayerPanel.module.scss';

const { Text } = Typography;

export const LayerPanel = () => {
  const {
    elements,
    selectedIds,
    selectElement,
    updateElement,
    deleteElement,
    duplicateElement,
    moveElement,
  } = useEditorStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  // 获取元素显示名称
  const getElementDisplayName = (element: typeof elements[0]) => {
    return element.name || `${element.type} ${element.id.slice(-4)}`;
  };

  // 开始编辑名称
  const startEditing = (element: typeof elements[0]) => {
    setEditingId(element.id);
    setEditingName(element.name);
  };

  // 保存名称
  const saveName = (id: string) => {
    if (editingName.trim()) {
      updateElement(id, { name: editingName.trim() });
    }
    setEditingId(null);
    setEditingName('');
  };

  // 切换可见性
  const toggleVisible = (id: string, visible: boolean) => {
    updateElement(id, { visible: !visible });
  };

  // 切换锁定
  const toggleLocked = (id: string, locked: boolean) => {
    updateElement(id, { locked: !locked });
  };

  // 图层列表（倒序显示，最上层在最上面）
  const reversedElements = [...elements].reverse();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Text strong>图层</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {elements.length} 个元素
        </Text>
      </div>

      <List
        className={styles.list}
        size="small"
        dataSource={reversedElements}
        renderItem={(element) => {
          const isSelected = selectedIds.includes(element.id);
          const isEditing = editingId === element.id;
          const displayName = getElementDisplayName(element);

          return (
            <List.Item
              className={`${styles.listItem} ${isSelected ? styles.selected : ''} ${!element.visible ? styles.hidden : ''
                }`}
              onClick={() => !element.locked && selectElement(element.id)}
            >
              <div className={styles.itemContent}>
                {/* 元素图标和名称 */}
                <div className={styles.itemLeft}>
                  <span className={styles.icon}>{getElementIcon(element.type)}</span>
                  {isEditing ? (
                    <Input
                      size="small"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onPressEnter={() => saveName(element.id)}
                      onBlur={() => saveName(element.id)}
                      autoFocus
                      className={styles.nameInput}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <Text
                      className={styles.name}
                      style={{
                        opacity: element.visible ? 1 : 0.5,
                        textDecoration: !element.visible ? 'line-through' : 'none',
                      }}
                    >
                      {displayName}
                    </Text>
                  )}
                </div>

                {/* 操作按钮 */}
                <div className={styles.itemRight} onClick={(e) => e.stopPropagation()}>
                  <Space size={4}>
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
                        className={styles.actionButton}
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
                        className={styles.actionButton}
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
                        className={styles.actionButton}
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
                        className={styles.actionButton}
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
                        className={styles.actionButton}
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
                        className={styles.actionButton}
                      />
                    </Tooltip>

                    {/* 重命名 */}
                    {!isEditing && (
                      <Tooltip title="重命名">
                        <Button
                          type="text"
                          size="small"
                          icon={<EditOutlined />}
                          onClick={(e) => {
                            e.stopPropagation();
                            startEditing(element);
                          }}
                          className={styles.actionButton}
                        />
                      </Tooltip>
                    )}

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
                        className={styles.actionButton}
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
                          className={styles.actionButton}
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

      {elements.length === 0 && (
        <div className={styles.empty}>
          <Text type="secondary">画布中暂无元素</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            从左侧拖拽元素到画布开始创作
          </Text>
        </div>
      )}
    </div>
  );
};
