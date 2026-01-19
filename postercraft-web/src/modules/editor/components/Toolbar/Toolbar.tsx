import { Button, Space, Tooltip, Select, InputNumber } from 'antd';
import {
  UndoOutlined,
  RedoOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
  SaveOutlined,
  DownloadOutlined,
  EyeOutlined,
  AppstoreAddOutlined,
  FullscreenOutlined,
  OneToOneOutlined,
} from '@ant-design/icons';
import { useEditorStore } from '../../store/editorStore';
import { ViewToolbar } from './ViewToolbar';
import { CANVAS_PRESET_OPTIONS, CANVAS_PRESET_SIZES } from '@/shared/constants';
import type { CanvasPreset } from '@/shared/types';
import styles from './Toolbar.module.scss';

interface Props {
  onSave?: () => void;
  onPreview?: () => void;
  onPublish?: () => void;
  onSaveAsTemplate?: () => void;
  onExportImage?: () => void;
  isPublished?: boolean; // 作品是否已发布
}

export const Toolbar = ({ onPreview, onPublish, onSaveAsTemplate, onExportImage, isPublished = false }: Props) => {
  const {
    canvasSize,
    canvasPreset,
    setCanvasSize,
    setCanvasPreset,
    zoom,
    setZoom,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useEditorStore();

  // 缩放选项
  const zoomOptions = [
    { label: '25%', value: 0.25 },
    { label: '50%', value: 0.5 },
    { label: '75%', value: 0.75 },
    { label: '100%', value: 1 },
    { label: '125%', value: 1.25 },
    { label: '150%', value: 1.5 },
    { label: '200%', value: 2 },
    { label: '300%', value: 3 },
    { label: '400%', value: 4 },
  ];

  // 适应画布：计算合适的缩放比例
  const handleFitToScreen = () => {
    // 获取可视区域大小（除去工具栏、侧边栏等）
    // 这里简化假设可用区域为窗口大小的 60%
    const availableWidth = window.innerWidth * 0.5; // 留出左右侧边栏空间
    const availableHeight = window.innerHeight * 0.7; // 留出工具栏空间

    const scaleX = availableWidth / canvasSize.width;
    const scaleY = availableHeight / canvasSize.height;

    // 取较小值，确保画布完全可见
    const fitZoom = Math.min(scaleX, scaleY, 1); // 最大不超过 100%
    setZoom(Math.max(0.1, Math.min(4, fitZoom))); // 限制在 0.1-4 范围内
  };

  // 快速设置为 100%
  const handleActualSize = () => {
    setZoom(1);
  };

  // 画布尺寸选项
  const sizeOptions = CANVAS_PRESET_OPTIONS.map(item => ({
    label: item.label,
    value: item.value,
  }));

  const handlePresetChange = (preset: CanvasPreset) => {
    setCanvasPreset(preset);
    if (preset !== 'custom') {
      const size = CANVAS_PRESET_SIZES[preset];
      setCanvasSize({ width: size.width, height: size.height });
    }
  };

  const handleCustomWidthChange = (width: number | null) => {
    if (width && width > 0) {
      setCanvasSize({ width, height: canvasSize.height });
    }
  };

  const handleCustomHeightChange = (height: number | null) => {
    if (height && height > 0) {
      setCanvasSize({ width: canvasSize.width, height });
    }
  };

  return (
    <header className={styles.toolbar}>
      <div className={styles.left}>
        <Select
          style={{ width: 200 }}
          placeholder="选择画布尺寸"
          options={sizeOptions}
          onChange={handlePresetChange}
          value={canvasPreset || 'custom'}
        />
        {canvasPreset === 'custom' ? (
          <Space.Compact>
            <InputNumber
              style={{ width: 80 }}
              min={100}
              max={3000}
              value={canvasSize.width}
              onChange={handleCustomWidthChange}
              addonBefore="W"
            />
            <InputNumber
              style={{ width: 80 }}
              min={100}
              max={3000}
              value={canvasSize.height}
              onChange={handleCustomHeightChange}
              addonBefore="H"
            />
          </Space.Compact>
        ) : (
          <span className={styles.sizeLabel}>
            {canvasSize.width} × {canvasSize.height}
          </span>
        )}
      </div>

      <div className={styles.center}>
        <Space>
          <Tooltip title="撤销 (Ctrl+Z)">
            <Button
              icon={<UndoOutlined />}
              disabled={!canUndo()}
              onClick={undo}
            />
          </Tooltip>
          <Tooltip title="重做 (Ctrl+Shift+Z)">
            <Button
              icon={<RedoOutlined />}
              disabled={!canRedo()}
              onClick={redo}
            />
          </Tooltip>
          <div className={styles.divider} />
          <ViewToolbar />
          <div className={styles.divider} />
          <Tooltip title="缩小 (Ctrl+-)">
            <Button
              icon={<ZoomOutOutlined />}
              onClick={() => setZoom(zoom - 0.1)}
              disabled={zoom <= 0.1}
            />
          </Tooltip>
          <Select
            style={{ width: 90 }}
            value={zoom}
            options={zoomOptions}
            onChange={setZoom}
            // 自定义显示格式：将小数转换为百分比
            optionRender={(option) => option.label}
            labelRender={(props) => {
              const percentage = Math.round((props.value as number) * 100);
              return <span>{percentage}%</span>;
            }}
          />
          <Tooltip title="放大 (Ctrl+=)">
            <Button
              icon={<ZoomInOutlined />}
              onClick={() => setZoom(zoom + 0.1)}
              disabled={zoom >= 4}
            />
          </Tooltip>
          <Tooltip title="适应画布 (Ctrl+0)">
            <Button
              icon={<FullscreenOutlined />}
              onClick={handleFitToScreen}
            />
          </Tooltip>
          <Tooltip title="100% 显示 (Ctrl+1)">
            <Button
              icon={<OneToOneOutlined />}
              onClick={handleActualSize}
            />
          </Tooltip>
        </Space>
      </div>

      <div className={styles.right}>
        <Space>
          <Tooltip title="预览">
            <Button icon={<EyeOutlined />} onClick={onPreview}>
              预览
            </Button>
          </Tooltip>
          <Tooltip title="导出图片">
            <Button icon={<DownloadOutlined />} onClick={onExportImage}>
              导出
            </Button>
          </Tooltip>
          <Tooltip title={isPublished ? '已发布的作品不允许修改，请先下线或复制后编辑' : '保存为模板'}>
            <Button
              icon={<AppstoreAddOutlined />}
              onClick={onSaveAsTemplate}
              disabled={isPublished}
            >
              保存为模板
            </Button>
          </Tooltip>
          <Tooltip title={isPublished ? '已发布的作品不允许修改，请先下线或复制后编辑' : '保存作品'}>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={onPublish}
              disabled={isPublished}
            >
              保存作品
            </Button>
          </Tooltip>
        </Space>
      </div>
    </header>
  );
};
