import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Spin, Result, Space, Typography, Divider } from 'antd';
import { EyeOutlined, CopyOutlined, HomeOutlined } from '@ant-design/icons';
import { getPublishedArtwork } from '@/shared/services/publishService';
import { PreviewRenderer } from '@/modules/preview/components/PreviewRenderer';
import { BrandFooter } from '@/shared/components/BrandFooter';
import type { PublishedArtwork, CanvasData } from '@/shared/types';
import styles from './ArtworkView.module.scss';

const { Title, Text, Paragraph } = Typography;

const ArtworkView = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [artwork, setArtwork] = useState<(PublishedArtwork & { canvasData: CanvasData }) | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadArtwork = async () => {
      try {
        const data = await getPublishedArtwork(id);
        setArtwork(data);
      } catch {
        setArtwork(null);
      } finally {
        setLoading(false);
      }
    };

    loadArtwork();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spin size="large" tip="加载中..." />
      </div>
    );
  }

  if (!artwork) {
    return (
      <div className={styles.error}>
        <Result
          status="404"
          title="作品不存在"
          subTitle="该作品可能已被删除或链接地址有误"
          extra={
            <Button type="primary" icon={<HomeOutlined />} onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* 作品信息头部 */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.info}>
            <Title level={2}>{artwork.title}</Title>
            {artwork.description && (
              <Paragraph type="secondary">{artwork.description}</Paragraph>
            )}
            <Space split={<Divider type="vertical" />}>
              <Space>
                <EyeOutlined />
                <Text type="secondary">{artwork.viewCount} 次浏览</Text>
              </Space>
              {artwork.category && (
                <Text type="secondary">分类：{artwork.category}</Text>
              )}
              <Text type="secondary">
                发布于 {new Date(artwork.publishTime).toLocaleDateString()}
              </Text>
            </Space>
            {artwork.tags && artwork.tags.length > 0 && (
              <div className={styles.tags}>
                {artwork.tags.map((tag, index) => (
                  <span key={index} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className={styles.actions}>
            {artwork.allowCopy && (
              <Button icon={<CopyOutlined />}>
                复制作品
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* 作品预览内容 */}
      <main className={styles.main}>
        <div className={styles.preview}>
          <PreviewRenderer canvasData={artwork.canvasData} />
        </div>
      </main>

      {/* 底部信息 */}
      <BrandFooter config={{ customText: '由 PosterCraft 创建' }} />
    </div>
  );
};

export default ArtworkView;
