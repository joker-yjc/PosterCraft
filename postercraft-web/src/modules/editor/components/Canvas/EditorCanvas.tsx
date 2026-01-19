import { useRef, useCallback, useEffect, forwardRef, useImperativeHandle } from 'react';
import type { ComponentType } from 'react';
import { Stage, Layer, Rect, Text } from 'react-konva';
import Konva from 'konva';
import { useEditorStore } from '../../store/editorStore';
import { elementRegistry } from '../../elements';
import { useImageExport } from '../../hooks/useImageExport';
import { GridOverlay } from './GridOverlay';
import { Ruler } from './Ruler';
import styles from './EditorCanvas.module.scss';

export interface EditorCanvasRef {
  exportImage: (format: 'png' | 'jpg', scale: number, quality: number) => Promise<void>;
}

export const EditorCanvas = forwardRef<EditorCanvasRef>((_, ref) => {
  const stageRef = useRef<Konva.Stage>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    canvasSize,
    background,
    zoom,
    elements,
    selectedIds,
    clearSelection,
    showGrid,
    showRuler,
    gridSize,
  } = useEditorStore();

  const { exportImage } = useImageExport(stageRef);

  // 暴露导出方法给父组件
  useImperativeHandle(ref, () => ({
    exportImage,
  }));

  const stageWidth = canvasSize.width;
  const stageHeight = canvasSize.height;

  // 监听 zoom 变化，强制更新 Stage
  useEffect(() => {
    if (stageRef.current) {
      const stage = stageRef.current;
      // 设置 Stage 的实际尺寸为缩放后的值
      stage.width(canvasSize.width * zoom);
      stage.height(canvasSize.height * zoom);
      // 设置缩放比例
      stage.scale({ x: zoom, y: zoom });
      // 强制重绘
      stage.batchDraw();
    }
  }, [zoom, canvasSize.width, canvasSize.height]);

  const handleStageClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      if (e.target === e.target.getStage()) {
        clearSelection();
      }
      if (e.target.attrs.id === 'canvas-background') {
        clearSelection();
      }
    },
    [clearSelection]
  );

  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div className={styles.canvasWrapper} ref={containerRef}>
      {/* 使用一个包装容器来组织标尺和画布的布局 */}
      <div className={styles.canvasWithRuler}>
        {/* 水平标尺 */}
        {showRuler && (
          <div className={styles.horizontalRulerWrapper}>
            <Ruler
              type="horizontal"
              size={canvasSize.width}
              zoom={zoom}
              visible={true}
            />
          </div>
        )}

        <div className={styles.contentRow}>
          {/* 垂直标尺 */}
          {showRuler && (
            <div className={styles.verticalRulerWrapper}>
              <Ruler
                type="vertical"
                size={canvasSize.height}
                zoom={zoom}
                visible={true}
              />
            </div>
          )}

          {/* 画布容器 */}
          <div
            className={styles.canvasContainer}
            style={{
              width: stageWidth * zoom,
              height: stageHeight * zoom,
            }}
          >
            <Stage
              ref={stageRef}
              width={canvasSize.width * zoom}
              height={canvasSize.height * zoom}
              scaleX={zoom}
              scaleY={zoom}
              onClick={handleStageClick}
              onTap={handleStageClick}
              style={{
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                borderRadius: '2px',
              }}
            >
              {/* 元素层 */}
              <Layer>
                {/* 画布背景 */}
                <Rect
                  id="canvas-background"
                  x={0}
                  y={0}
                  width={canvasSize.width}
                  height={canvasSize.height}
                  fill={background}
                />

                {/* 网格层 - 在背景之上 */}
                <GridOverlay
                  width={canvasSize.width}
                  height={canvasSize.height}
                  gridSize={gridSize}
                  visible={showGrid}
                />

                {/* 空画布提示 */}
                {elements.length === 0 && (
                  <Text
                    x={canvasSize.width / 2 - 60}
                    y={canvasSize.height / 2 - 10}
                    text="点击左侧添加元素"
                    fontSize={14}
                    fill="#999"
                  />
                )}

                {/* 从注册表获取渲染器渲染元素 */}
                {sortedElements.map((element) => {
                  if (!element.visible) return null;

                  const definition = elementRegistry.get(element.type);
                  if (!definition) {
                    console.warn(`No renderer found for element type: ${element.type}`);
                    return null;
                  }

                  const Renderer = definition.Renderer as ComponentType<{
                    element: typeof element;
                    isSelected: boolean;
                  }>;
                  return (
                    <Renderer
                      key={element.id}
                      element={element}
                      isSelected={selectedIds.includes(element.id)}
                    />
                  );
                })}
              </Layer>
            </Stage>
          </div>
        </div>
      </div>
    </div>
  );
});
