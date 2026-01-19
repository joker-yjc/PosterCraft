import { useParams } from 'react-router-dom';
import { Button } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { usePublishedPage } from '@/shared/hooks/usePublishedPage';
import { useViewportAdapter } from '@/shared/hooks/useViewportAdapter';
import { PreviewRenderer } from '@/modules/preview/components/PreviewRenderer';
import { BrandFooter } from '@/shared/components/BrandFooter';
import DataStateWrapper from '@/shared/components/DataStateWrapper';
import styles from './PublishedPage.module.scss';

const PublishedPage = () => {
  const { publishUrl } = useParams<{ publishUrl: string }>();
  const { artwork, loading, error, handleFormSubmit, retry } = usePublishedPage(publishUrl);

  // 启用 viewport 适配
  useViewportAdapter(artwork?.canvasData.canvas.width || null);

  return (
    <div className={styles.container}>
      <DataStateWrapper
        loading={loading}
        error={error}
        empty={!loading && !error && !artwork}
        loadingConfig={{
          tip: '加载中...',
          fullscreen: true,
        }}
        errorConfig={{
          title: error?.message === '页面不存在或已被删除' ? '页面不存在' : '加载失败',
          subTitle: error?.message || '抱歉，您访问的页面不存在或已被删除',
          onRetry: error?.message !== '页面不存在或已被删除' ? retry : undefined,
          fullscreen: true,
        }}
        emptyConfig={{
          description: '页面不存在',
          extra: (
            <Button type="primary" icon={<HomeOutlined />} href="/">
              返回首页
            </Button>
          ),
          fullscreen: true,
        }}
      >
        {artwork && (
          <>
            {/* 画布渲染区域 */}
            <main className={styles.main}>
              <div className={styles.canvas}>
                <PreviewRenderer canvasData={artwork.canvasData} onSubmit={handleFormSubmit} />
              </div>
            </main>

            {/* 底部品牌标识 */}
            <BrandFooter />
          </>
        )}
      </DataStateWrapper>
    </div>
  );
};

export default PublishedPage;
