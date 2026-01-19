import { Card, Button, Row, Col, Typography, Tag, Space, Popconfirm, message, Pagination, Modal } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, FormOutlined, CopyOutlined, RocketOutlined, StopOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { ArtworkDto } from '@/shared/types';
import { getMyArtworksPaginated, deleteArtwork, duplicateArtwork, publishArtwork, unpublishArtwork } from '@/shared/api/artwork';
import { usePagination } from '@/shared/hooks/usePagination';
import DataStateWrapper from '@/shared/components/DataStateWrapper';

const { Meta } = Card;
const { Text } = Typography;

const MyArtworks = () => {
  const navigate = useNavigate();

  const {
    data: artworks,
    loading,
    error,
    total,
    current,
    pageSize,
    onChange,
    refresh,
  } = usePagination((page, size) => getMyArtworksPaginated(page, size), {
    defaultPageSize: 12,
  });

  const handleEdit = (artwork: ArtworkDto) => {
    // 如果作品已发布，提示用户先下线或复制后编辑
    if (artwork.isPublished) {
      Modal.confirm({
        title: '作品已发布',
        content: '此作品已上线，为保证用户访问的一致性，无法直接编辑。你可以：',
        okText: '复制后编辑',
        cancelText: '取消',
        onOk: async () => {
          await handleDuplicate(artwork.id);
        },
        footer: (_, { OkBtn, CancelBtn }) => (
          <>
            <Button onClick={() => {
              Modal.destroyAll();
              handleUnpublish(artwork.id);
            }}>
              先下线后编辑
            </Button>
            <CancelBtn />
            <OkBtn />
          </>
        ),
      });
      return;
    }

    // 从我的作品进入编辑器时，携带类型标记为 artwork，避免被当成模板 ID 使用
    navigate(`/editor/${artwork.id}?type=artwork`);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteArtwork(id);
      message.success('删除成功');
      refresh();
    } catch (error) {
      console.error('Delete artwork error:', error);
      message.error('删除失败');
    }
  };

  const handlePreview = (artwork: ArtworkDto) => {
    if (artwork.publishUrl) {
      window.open(`/p/${artwork.publishUrl}`, '_blank');
    } else {
      message.warning('该作品尚未发布');
    }
  };

  const handleViewFormData = (artworkId: string) => {
    navigate(`/forms/${artworkId}`);
  };

  const handleDuplicate = async (id: string) => {
    try {
      const newArtwork = await duplicateArtwork(id);
      message.success('复制成功');
      navigate(`/editor/${newArtwork.id}?type=artwork`);
    } catch (error) {
      console.error('Duplicate artwork error:', error);
      // 错误已在 request.ts 中统一处理
    }
  };

  const handlePublish = async (id: string) => {
    try {
      const result = await publishArtwork(id);
      message.success('上线成功！可以通过链接访问了');
      refresh();
    } catch (error) {
      console.error('Publish artwork error:', error);
      // 错误已在 request.ts 中统一处理
    }
  };

  const handleUnpublish = async (id: string) => {
    try {
      await unpublishArtwork(id);
      message.success('已下线');
      refresh();
    } catch (error) {
      console.error('Unpublish artwork error:', error);
      // 错误已在 request.ts 中统一处理
    }
  };

  const getStatusTag = (artwork: ArtworkDto) => {
    if (!artwork.isPublished) {
      return <Tag>草稿</Tag>;
    }
    return <Tag color="success">已上线</Tag>;
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>我的作品</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/editor')}
        >
          创建作品
        </Button>
      </div>

      <DataStateWrapper
        loading={loading}
        error={error}
        empty={!loading && artworks.length === 0}
        emptyConfig={{
          description: '暂无作品，去创建第一个吧',
          extra: (
            <Button type="primary" onClick={() => navigate('/editor')}>
              立即创建
            </Button>
          ),
        }}
        errorConfig={{
          onRetry: refresh,
        }}
      >
        <Row gutter={[24, 24]}>
          {artworks.map((artwork: ArtworkDto) => (
            <Col xs={24} sm={12} md={8} lg={6} key={artwork.id}>
              <Card
                hoverable
                cover={
                  <div
                    style={{
                      height: 200,
                      overflow: 'hidden',
                      position: 'relative',
                      background: '#f0f2f5',
                    }}
                    onClick={() => handleEdit(artwork)}
                  >
                    {artwork.thumbnail ? (
                      <img
                        alt={artwork.title}
                        src={artwork.thumbnail}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div
                        style={{
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#999',
                        }}
                      >
                        暂无预览
                      </div>
                    )}
                    <div style={{ position: 'absolute', top: 8, right: 8 }}>
                      {getStatusTag(artwork)}
                    </div>
                  </div>
                }
                actions={[
                  <EditOutlined
                    key="edit"
                    onClick={() => handleEdit(artwork)}
                    title={artwork.isPublished ? '已发布的作品不能直接编辑' : '编辑作品'}
                  />,
                  <Popconfirm
                    key="duplicate"
                    title="复制作品"
                    description="将创建该作品的副本，是否继续？"
                    onConfirm={() => handleDuplicate(artwork.id)}
                    okText="确认复制"
                    cancelText="取消"
                  >
                    <CopyOutlined title="复制作品" />
                  </Popconfirm>,
                  !artwork.isPublished ? (
                    <Popconfirm
                      key="publish"
                      title="上线作品"
                      description="上线后将生成公开访问链接，是否继续？"
                      onConfirm={() => handlePublish(artwork.id)}
                      okText="确认上线"
                      cancelText="取消"
                    >
                      <RocketOutlined title="上线" />
                    </Popconfirm>
                  ) : (
                    <Popconfirm
                      key="unpublish"
                      title="下线作品"
                      description="下线后将无法通过链接访问，是否继续？"
                      onConfirm={() => handleUnpublish(artwork.id)}
                      okText="确认下线"
                      cancelText="取消"
                      okButtonProps={{ danger: true }}
                    >
                      <StopOutlined title="下线" />
                    </Popconfirm>
                  ),
                  artwork.publishUrl && (
                    <EyeOutlined key="preview" onClick={() => handlePreview(artwork)} />
                  ),
                  artwork.publishUrl && (
                    <FormOutlined
                      key="form"
                      onClick={() => handleViewFormData(artwork.id)}
                      title="查看表单数据"
                    />
                  ),
                  <Popconfirm
                    key="delete"
                    title="删除作品"
                    description="删除后无法恢复，是否继续？"
                    onConfirm={() => handleDelete(artwork.id)}
                    okText="确认删除"
                    cancelText="取消"
                    okButtonProps={{ danger: true }}
                  >
                    <DeleteOutlined />
                  </Popconfirm>,
                ].filter(Boolean)}
              >
                <Meta
                  title={artwork.title}
                  description={
                    <Space direction="vertical" size={0}>
                      {artwork.template && (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          基于: {artwork.template.title}
                        </Text>
                      )}
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        更新于: {new Date(artwork.updatedAt).toLocaleDateString()}
                      </Text>
                    </Space>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
        <div style={{ marginTop: 24, textAlign: 'right' }}>
          <Pagination
            current={current}
            pageSize={pageSize}
            total={total}
            onChange={onChange}
            showSizeChanger
            showQuickJumper
            showTotal={(total) => `共 ${total} 条`}
          />
        </div>
      </DataStateWrapper>
    </div>
  );
};

export default MyArtworks;
