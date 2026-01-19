import { useState } from 'react';
import { Button } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import type { CanvasData } from '@/shared/types';
import { PreviewRenderer } from '../components/PreviewRenderer';
import { useViewportAdapter } from '@/shared/hooks/useViewportAdapter';
import DataStateWrapper from '@/shared/components/DataStateWrapper';
import styles from './Preview.module.scss';

const Preview = () => {
  const [canvasData] = useState<CanvasData | null>(() => {
    const data = localStorage.getItem('previewData');
    if (!data) return null;
    try {
      return JSON.parse(data) as CanvasData;
    } catch {
      return null;
    }
  });

  // 启用 viewport 适配
  useViewportAdapter(canvasData?.canvas.width || null);

  return (
    <div className={styles.container}>
      <DataStateWrapper
        loading={false}
        error={null}
        empty={!canvasData}
        emptyConfig={{
          description: '没有预览数据，请从编辑器中点击预览按钮',
          extra: (
            <Button type="primary" icon={<HomeOutlined />} href="/editor">
              返回编辑器
            </Button>
          ),
          fullscreen: true,
        }}
      >
        {canvasData && (
          <div className={styles.content}>
            <PreviewRenderer canvasData={canvasData} />
          </div>
        )}
      </DataStateWrapper>
    </div>
  );
};

export default Preview;
