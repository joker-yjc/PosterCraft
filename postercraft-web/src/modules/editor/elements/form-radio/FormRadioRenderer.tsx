import { useRef, useEffect } from 'react';
import { Rect, Text, Group, Transformer } from 'react-konva';
import Konva from 'konva';
import type { FormRadioElement } from '@/shared/types';
import { useEditorStore } from '../../store/editorStore';

interface Props {
  element: FormRadioElement;
  isSelected: boolean;
}

export const FormRadioRenderer = ({ element, isSelected }: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const { updateElement, selectElement, saveToHistory } = useEditorStore();
  const isCheckbox = element.type === 'form-checkbox';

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
        width: Math.round(Math.max(120, element.size.width * scaleX)),
        height: Math.round(Math.max(40, element.size.height * scaleY)),
      },
    });
    saveToHistory();

    // 强制更新 Transformer
    if (trRef.current) {
      trRef.current.forceUpdate();
      trRef.current.getLayer()?.batchDraw();
    }
  };

  const optionsToRender =
    element.dataSource.type === 'manual'
      ? element.dataSource.manualOptions ?? element.options
      : element.options;

  const font = element.style.font ?? {
    family: element.style.fontFamily ?? 'PingFang SC',
    size: element.style.fontSize ?? 14,
    bold: element.style.bold ?? false,
    italic: element.style.italic ?? false,
    underline: element.style.underline ?? false,
  };
  const fontSize = font.size;
  const fontFamily = font.family;
  const fontStyle = `${font.bold ? 'bold' : ''} ${font.italic ? 'italic' : ''}`.trim();
  const textDecoration = font.underline ? 'underline' : '';
  const itemGap = 12;
  const boxSize = 16;
  const textGap = 8;
  const itemHeight = Math.max(boxSize, fontSize) + 12;
  const isHorizontal = element.layout === 'horizontal';
  const maxWidth = Math.max(1, element.size.width);

  const positionedOptions = optionsToRender.reduce(
    (acc, option) => {
      const estimatedTextWidth = option.label.length * fontSize * 0.6;
      const itemWidth = boxSize + textGap + estimatedTextWidth + 12;

      if (isHorizontal) {
        const shouldWrap = acc.cursorX > 0 && acc.cursorX + itemWidth > maxWidth;
        const nextRowY = shouldWrap ? acc.cursorY + itemHeight : acc.cursorY;
        const nextCursorX = shouldWrap ? 0 : acc.cursorX;

        return {
          cursorX: nextCursorX + itemWidth + itemGap,
          cursorY: nextRowY,
          items: [...acc.items, { option, x: nextCursorX, y: nextRowY }],
        };
      }

      return {
        cursorX: 0,
        cursorY: acc.cursorY + itemHeight,
        items: [...acc.items, { option, x: 0, y: acc.cursorY }],
      };
    },
    {
      cursorX: 0,
      cursorY: 0,
      items: [] as Array<{
        option: { label: string; value: string };
        x: number;
        y: number;
      }>,
    }
  );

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
        clipFunc={(ctx) => {
          ctx.rect(0, 0, element.size.width, element.size.height);
        }}
      >
        <Rect
          width={element.size.width}
          height={element.size.height}
          fill="rgba(0,0,0,0)"
          listening={false}
        />

        {positionedOptions.items.map(({ option, x, y }) => (
          <Group key={option.value} x={x} y={y}>
            <Rect
              x={0}
              y={(itemHeight - boxSize) / 2}
              width={boxSize}
              height={boxSize}
              stroke={element.style.activeColor}
              strokeWidth={1.5}
              cornerRadius={isCheckbox ? 2 : 8}
            />
            <Text
              x={boxSize + textGap}
              y={(itemHeight - fontSize) / 2}
              text={option.label}
              fontSize={fontSize}
              fontFamily={fontFamily}
              fontStyle={fontStyle}
              textDecoration={textDecoration}
              fill={element.style.textColor}
            />
          </Group>
        ))}
      </Group>
      {isSelected && !element.locked && (
        <Transformer
          ref={trRef}
          rotateEnabled={false}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 120 || newBox.height < 40) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
};
