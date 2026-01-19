import { useRef, useEffect, useState } from 'react';
import { Text, Transformer } from 'react-konva';
import Konva from 'konva';
import type { TextElement } from '@/shared/types';
import { useEditorStore } from '../../store/editorStore';

interface Props {
  element: TextElement;
  isSelected: boolean;
}

export const TextRenderer = ({ element, isSelected }: Props) => {
  const shapeRef = useRef<Konva.Text>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const [isEditing, setIsEditing] = useState(false);

  const { updateElement, selectElement, saveToHistory } = useEditorStore();
  const direction = element.font.direction ?? 'horizontal';
  const isVertical = direction === 'vertical';
  const displayText = isVertical
    ? element.content
      .split('\n')
      .map((line) => Array.from(line).join('\n'))
      .join('\n')
    : element.content;

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current && !isEditing) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  }, [
    isSelected,
    isEditing,
    element.size.width,
    element.size.height,
    element.rotation,
    element.position.x,
    element.position.y,
    direction,
  ]);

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

  const handleDblClick = () => {
    if (element.locked) return;

    const node = shapeRef.current;
    const stage = node?.getStage();
    const layer = node?.getLayer();
    if (!node || !stage || !layer) return;

    setIsEditing(true);
    trRef.current?.hide();
    layer.draw();

    const textPosition = node.absolutePosition();
    const stageBox = stage.container().getBoundingClientRect();
    const areaPosition = {
      x: stageBox.left + textPosition.x,
      y: stageBox.top + textPosition.y,
    };

    const textarea = document.createElement('textarea');
    document.body.appendChild(textarea);

    textarea.value = element.content;
    textarea.style.position = 'fixed';
    textarea.style.top = `${areaPosition.y}px`;
    textarea.style.left = `${areaPosition.x}px`;
    textarea.style.width = `${node.width() - node.padding() * 2}px`;
    textarea.style.height = `${node.height() - node.padding() * 2 + 5}px`;
    textarea.style.fontSize = `${element.font.size}px`;
    textarea.style.fontFamily = element.font.family;
    textarea.style.color = element.font.color;
    textarea.style.border = '2px solid #667eea';
    textarea.style.borderRadius = '4px';
    textarea.style.padding = '4px';
    textarea.style.margin = '0';
    textarea.style.overflow = 'hidden';
    textarea.style.background = 'white';
    textarea.style.outline = 'none';
    textarea.style.resize = 'none';
    textarea.style.lineHeight = String(element.font.lineHeight);
    textarea.style.textAlign = element.font.align;
    textarea.style.transformOrigin = 'left top';
    textarea.style.transform = element.rotation ? `rotate(${element.rotation}deg)` : '';
    textarea.style.writingMode = isVertical ? 'vertical-rl' : 'horizontal-tb';
    textarea.style.textOrientation = isVertical ? 'upright' : 'mixed';
    textarea.style.zIndex = '10000';

    textarea.focus();

    const removeTextarea = () => {
      textarea.removeEventListener('keydown', handleKeyDown);
      textarea.removeEventListener('blur', handleBlur);
      document.body.removeChild(textarea);
      setIsEditing(false);
      trRef.current?.show();
      layer.draw();
    };

    const handleBlur = () => {
      const newContent = textarea.value;
      if (newContent !== element.content) {
        updateElement(element.id, { content: newContent });
        saveToHistory();
      }
      removeTextarea();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        removeTextarea();
      }
      if (e.key === 'Enter' && !e.shiftKey) {
        handleBlur();
      }
    };

    textarea.addEventListener('keydown', handleKeyDown);
    textarea.addEventListener('blur', handleBlur);
  };

  return (
    <>
      <Text
        ref={shapeRef}
        id={element.id}
        text={displayText}
        x={element.position.x}
        y={element.position.y}
        width={element.size.width}
        height={element.size.height}
        fontSize={element.font.size}
        fontFamily={element.font.family}
        fill={element.font.color}
        fontStyle={`${element.font.bold ? 'bold' : ''} ${element.font.italic ? 'italic' : ''}`}
        textDecoration={element.font.underline ? 'underline' : ''}
        align={element.font.align}
        lineHeight={element.font.lineHeight}
        letterSpacing={element.font.letterSpacing}
        rotation={element.rotation}
        opacity={element.opacity}
        visible={element.visible && !isEditing}
        draggable={!element.locked}
        wrap={isVertical ? 'none' : 'word'}
        onClick={() => selectElement(element.id)}
        onTap={() => selectElement(element.id)}
        onDblClick={handleDblClick}
        onDblTap={handleDblClick}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />
      {isSelected && !element.locked && !isEditing && (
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
