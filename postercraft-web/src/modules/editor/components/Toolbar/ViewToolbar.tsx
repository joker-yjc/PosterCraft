import { Space, Button, Tooltip, InputNumber } from 'antd';
import { BorderOutlined, ColumnWidthOutlined } from '@ant-design/icons';
import { useEditorStore } from '../../store/editorStore';
import styles from './ViewToolbar.module.scss';

/**
 * 视图辅助工具栏
 */
export const ViewToolbar = () => {
  const {
    showGrid,
    showRuler,
    gridSize,
    toggleGrid,
    toggleRuler,
    setGridSize,
  } = useEditorStore();

  return (
    <div className={styles.toolbar}>
      <Space size="small">
        <Tooltip title="显示/隐藏标尺">
          <Button
            type={showRuler ? 'primary' : 'text'}
            icon={<ColumnWidthOutlined />}
            size="small"
            onClick={toggleRuler}
          />
        </Tooltip>

        <Tooltip title="显示/隐藏网格">
          <Button
            type={showGrid ? 'primary' : 'text'}
            icon={<BorderOutlined />}
            size="small"
            onClick={toggleGrid}
          />
        </Tooltip>

        <Tooltip title="网格大小">
          <InputNumber
            size="small"
            min={5}
            max={50}
            step={5}
            precision={0}
            value={gridSize}
            onChange={(value) => value && setGridSize(value)}
            style={{ width: 60 }}
            disabled={!showGrid}
          />
        </Tooltip>
      </Space>
    </div>
  );
};
