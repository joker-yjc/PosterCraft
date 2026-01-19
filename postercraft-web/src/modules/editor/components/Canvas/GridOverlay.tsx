import { Line, Group } from 'react-konva';
import type { ReactElement } from 'react';

interface Props {
  width: number;
  height: number;
  gridSize: number;
  visible: boolean;
}

/**
 * 网格背景组件
 */
export const GridOverlay = ({ width, height, gridSize, visible }: Props) => {
  if (!visible) return null;

  const lines: ReactElement[] = [];

  // 绘制垂直线
  for (let i = 0; i <= width; i += gridSize) {
    lines.push(
      <Line
        key={`v-${i}`}
        points={[i, 0, i, height]}
        stroke="#e0e0e0"
        strokeWidth={i % (gridSize * 5) === 0 ? 1 : 0.5}
        listening={false}
      />
    );
  }

  // 绘制水平线
  for (let i = 0; i <= height; i += gridSize) {
    lines.push(
      <Line
        key={`h-${i}`}
        points={[0, i, width, i]}
        stroke="#e0e0e0"
        strokeWidth={i % (gridSize * 5) === 0 ? 1 : 0.5}
        listening={false}
      />
    );
  }

  return <Group listening={false}>{lines}</Group>;
};
