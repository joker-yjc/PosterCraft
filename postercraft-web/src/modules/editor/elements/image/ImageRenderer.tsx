import { useRef, useEffect, useState } from 'react';
import { Image as KonvaImage, Transformer, Rect, Group } from 'react-konva';
import Konva from 'konva';
import type { ImageElement } from '@/shared/types';
import { useEditorStore } from '../../store/editorStore';

interface Props {
  element: ImageElement;
  isSelected: boolean;
}

export const ImageRenderer = ({ element, isSelected }: Props) => {
  const shapeRef = useRef<Konva.Image | Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  const { updateElement, selectElement, saveToHistory } = useEditorStore();

  useEffect(() => {
    if (!element.src) return;
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = element.src;
    img.onload = () => setImage(img);
  }, [element.src]);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected, element.size.width, element.size.height, element.rotation, element.isBackground, element.position.x, element.position.y]);

  if (!image) return null;

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    updateElement(element.id, {
      position: {
        x: Math.round(e.target.x()),
        y: Math.round(e.target.y()),
      },
    });
    saveToHistory();
  };

  const handleTransformEnd = () => {
    const node = shapeRef.current;
    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);

    updateElement(element.id, {
      position: {
        x: Math.round(node.x()),
        y: Math.round(node.y()),
      },
      size: {
        width: Math.round(Math.max(20, node.width() * scaleX)),
        height: Math.round(Math.max(20, node.height() * scaleY)),
      },
      rotation: Math.round(node.rotation()),
    });
    saveToHistory();

    // 强制更新 Transformer
    if (trRef.current) {
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  };

  // 背景模式渲染 - 自动铺满画布
  if (element.isBackground) {
    const canvasSize = useEditorStore.getState().canvasSize;
    const repeatX = element.backgroundRepeat === 'repeat' || element.backgroundRepeat === 'repeat-x';
    const repeatY = element.backgroundRepeat === 'repeat' || element.backgroundRepeat === 'repeat-y';

    // 计算图片尺寸
    let imgWidth = image.width;
    let imgHeight = image.height;

    if (element.backgroundSize === 'cover') {
      const scale = Math.max(canvasSize.width / image.width, canvasSize.height / image.height);
      imgWidth = image.width * scale;
      imgHeight = image.height * scale;
    } else if (element.backgroundSize === 'contain') {
      const scale = Math.min(canvasSize.width / image.width, canvasSize.height / image.height);
      imgWidth = image.width * scale;
      imgHeight = image.height * scale;
    }

    // 计算平铺数量
    const cols = repeatX ? Math.ceil(canvasSize.width / imgWidth) : 1;
    const rows = repeatY ? Math.ceil(canvasSize.height / imgHeight) : 1;

    return (
      <>
        <Group
          ref={shapeRef as React.RefObject<Konva.Group>}
          x={0}
          y={0}
          width={canvasSize.width}
          height={canvasSize.height}
          rotation={0}
          opacity={element.opacity}
          draggable={false}
          onClick={() => selectElement(element.id)}
          onTap={() => selectElement(element.id)}
          clipFunc={(ctx) => {
            ctx.rect(0, 0, canvasSize.width, canvasSize.height);
          }}
        >
          {/* 背景框指示 */}
          <Rect
            width={canvasSize.width}
            height={canvasSize.height}
            stroke={isSelected ? '#667eea' : 'transparent'}
            strokeWidth={2}
            listening={false}
          />

          {/* 平铺图片 */}
          {Array.from({ length: rows }).map((_, row) =>
            Array.from({ length: cols }).map((_, col) => (
              <KonvaImage
                key={`${row}-${col}`}
                image={image}
                x={col * imgWidth}
                y={row * imgHeight}
                width={imgWidth}
                height={imgHeight}
                listening={false}
              />
            ))
          )}
        </Group>
        {isSelected && !element.locked && (
          <Rect
            x={0}
            y={0}
            width={canvasSize.width}
            height={canvasSize.height}
            stroke="#667eea"
            strokeWidth={2}
            dash={[5, 5]}
            listening={false}
          />
        )}
      </>
    );
  }

  // 普通图片模式
  return (
    <>
      <KonvaImage
        ref={shapeRef as React.RefObject<Konva.Image>}
        image={image}
        id={element.id}
        x={element.position.x}
        y={element.position.y}
        width={element.size.width}
        height={element.size.height}
        rotation={element.rotation}
        opacity={element.opacity}
        visible={element.visible}
        draggable={!element.locked}
        onClick={() => selectElement(element.id)}
        onTap={() => selectElement(element.id)}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />
      {isSelected && !element.locked && (
        <Transformer
          ref={trRef}
          rotateEnabled={true}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 20 || newBox.height < 20) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
};
