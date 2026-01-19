import { useRef, useEffect } from 'react';
import { Rect, Text, Group, Transformer } from 'react-konva';
import Konva from 'konva';
import type { FormSelectElement } from '@/shared/types';
import { useEditorStore } from '../../store/editorStore';

interface Props {
  element: FormSelectElement;
  isSelected: boolean;
}

export const FormSelectRenderer = ({ element, isSelected }: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const { updateElement, selectElement, saveToHistory } = useEditorStore();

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
      >
        <Rect
          width={element.size.width}
          height={element.size.height}
          fill={element.style.backgroundColor}
          stroke={element.style.borderColor}
          strokeWidth={1}
          cornerRadius={element.style.borderRadius}
        />
        <Text
          text={element.placeholder}
          x={12}
          y={(element.size.height - 14) / 2}
          fontSize={14}
          fill={element.style.placeholderColor}
          width={element.size.width - 40}
        />
        <Text
          text="▼"
          x={element.size.width - 28}
          y={(element.size.height - 12) / 2}
          fontSize={12}
          fill="#666666"
        />
      </Group>
      {isSelected && !element.locked && (
        <Transformer ref={trRef} rotateEnabled={false} />
      )}
    </>
  );
};
