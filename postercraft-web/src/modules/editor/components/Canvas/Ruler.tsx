import styles from './Ruler.module.scss';

interface Props {
  type: 'horizontal' | 'vertical';
  size: number; // 画布宽度或高度
  zoom: number;
  visible: boolean;
}

/**
 * 标尺组件
 */
export const Ruler = ({ type, size, zoom, visible }: Props) => {
  if (!visible) return null;

  const rulerSize = 20; // 标尺的宽度/高度

  // 根据缩放比例动态调整刻度间隔
  let step = 50; // 默认刻度间隔（像素）
  if (zoom < 0.5) {
    step = 100; // 缩小很多时，增大间隔
  } else if (zoom > 2) {
    step = 25; // 放大很多时，减小间隔
  }

  const marks: number[] = [];

  // 生成刻度点
  for (let i = 0; i <= size; i += step) {
    marks.push(i);
  }

  return (
    <div
      className={`${styles.ruler} ${type === 'horizontal' ? styles.horizontal : styles.vertical}`}
      style={{
        // 标尺大小要匹配缩放后的画布
        [type === 'horizontal' ? 'width' : 'height']: size * zoom,
        [type === 'horizontal' ? 'height' : 'width']: rulerSize,
      }}
    >
      {marks.map((mark) => {
        // 刻度位置要根据缩放计算
        const position = mark * zoom;
        const isLarge = mark % (step * 2) === 0;

        return (
          <div
            key={mark}
            className={styles.mark}
            style={{
              [type === 'horizontal' ? 'left' : 'top']: position,
            }}
          >
            <div className={`${styles.tick} ${isLarge ? styles.large : styles.small}`} />
            {isLarge && <span className={styles.label}>{mark}</span>}
          </div>
        );
      })}
    </div>
  );
};
