import { useRef, useEffect } from 'react';
import { Rect, Text, Group, Transformer } from 'react-konva';
import Konva from 'konva';
import type { SubmitButtonElement, LinkButtonElement } from '@/shared/types';
import { THEME_PRIMARY_COLOR } from '@/shared/constants';
import { useEditorStore } from '../../store/editorStore';

interface Props {
  element: SubmitButtonElement | LinkButtonElement;
  isSelected: boolean;
}

export const ButtonRenderer = ({ element, isSelected }: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const { updateElement, selectElement, saveToHistory } = useEditorStore();
  const isLinkButton = element.type === 'link-button';

  useEffect(() => {
    if (isSelected && trRef.current && groupRef.current) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected, element.size.width, element.size.height, element.position.x, element.position.y]);

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    updateElement(element.id, {
      position: { x: Math.round(e.target.x()), y: Math.round(e.target.y()) },
    });
    saveToHistory();

    // 强制更新 Transformer
    if (trRef.current) {
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  };

  const handleTransformEnd = () => {
    const node = groupRef.current;
    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);

    updateElement(element.id, {
      position: { x: Math.round(node.x()), y: Math.round(node.y()) },
      size: {
        width: Math.round(Math.max(80, element.size.width * scaleX)),
        height: Math.round(Math.max(32, element.size.height * scaleY)),
      },
    });
    saveToHistory();

    // 强制更新 Transformer
    if (trRef.current) {
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  };

  return (
    <>
      <Group
        ref={groupRef}
        x={element.position.x}
        y={element.position.y}
        draggable={!element.locked}
        onClick={() => selectElement(element.id)}
        onTap={() => selectElement(element.id)}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      >
        <Rect
          width={element.size.width}
          height={element.size.height}
          fill={isLinkButton ? 'transparent' : element.style.backgroundColor}
          cornerRadius={isLinkButton ? 0 : element.style.borderRadius}
          shadowColor={isLinkButton ? 'transparent' : 'rgba(0,0,0,0.1)'}
          shadowBlur={isLinkButton ? 0 : 4}
          shadowOffsetY={isLinkButton ? 0 : 2}
        />
        <Text
          text={element.text}
          x={0}
          y={(element.size.height - element.style.fontSize) / 2}
          width={element.size.width}
          align="center"
          fontSize={element.style.fontSize}
          fill={isLinkButton ? THEME_PRIMARY_COLOR : element.style.textColor}
          fontStyle="bold"
        />
      </Group>
      {isSelected && !element.locked && (
        <Transformer ref={trRef} rotateEnabled={false} />
      )}
    </>
  );
};
