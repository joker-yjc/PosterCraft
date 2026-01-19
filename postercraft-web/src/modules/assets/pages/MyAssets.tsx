import { Card, Button, Upload, Row, Col, Typography, message, Image, Pagination, type UploadProps } from 'antd';
import { UploadOutlined, InboxOutlined, DeleteOutlined } from '@ant-design/icons';
import DataStateWrapper from '@/shared/components/DataStateWrapper';
import { usePagination } from '@/shared/hooks/usePagination';
import { getMyAssets, uploadAsset, deleteAsset } from '@/shared/api/asset';

const { Dragger } = Upload;
const { Text } = Typography;

type CustomRequestOptions = Parameters<NonNullable<UploadProps['customRequest']>>[0];

const MyAssets = () => {
  const {
    data: assets,
    loading,
    error,
    total,
    current,
    pageSize,
    onChange,
    refresh,
    run,
  } = usePagination((page, size) => getMyAssets(page, size), { defaultPageSize: 20 });

  const handleUpload = async (options: CustomRequestOptions) => {
    const { file, onSuccess, onError } = options;
    try {
      // 调用封装好的素材上传接口，后端会保存文件信息到数据库
      await uploadAsset(file as File);
      message.success('上传成功');
      onSuccess?.('ok');
      // 上传成功后刷新列表，回到第一页可以看到最新的
      run();
    } catch (err) {
      message.error('上传失败');
      onError?.(err as Error);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>我的素材</h1>
        <Upload
          showUploadList={false}
          customRequest={handleUpload}
          accept="image/*"
        >
          <Button type="primary" icon={<UploadOutlined />}>
            上传素材
          </Button>
        </Upload>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <Dragger
          name="file"
          multiple
          customRequest={handleUpload}
          accept="image/*"
          showUploadList={false}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
          <p className="ant-upload-hint">支持 JPG、PNG、SVG 格式，单张最大 10MB</p>
        </Dragger>
      </Card>

      <DataStateWrapper
        loading={loading}
        error={error}
        empty={!loading && assets.length === 0}
        emptyConfig={{
          description: '暂无素材',
        }}
        errorConfig={{
          onRetry: refresh,
        }}
      >
        <Row gutter={[16, 16]}>
          {assets.map((asset) => (
            <Col xs={12} sm={8} md={6} lg={4} key={asset.id}>
              <Card
                hoverable
                cover={
                  <div
                    style={{
                      height: 120,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f0f2f5',
                      overflow: 'hidden',
                      padding: 8,
                    }}
                  >
                    <Image
                      src={asset.fileUrl}
                      alt={asset.fileName}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                      preview={{ mask: '预览' }}
                    />
                  </div>
                }
                actions={[
                  <DeleteOutlined
                    key="delete"
                    onClick={async () => {
                      try {
                        await deleteAsset(asset.id);
                        message.success('删除成功');
                        refresh();
                      } catch {
                        message.error('删除失败');
                      }
                    }}
                  />,
                ]}
                bodyStyle={{ padding: 12 }}
              >
                <div style={{ overflow: 'hidden' }}>
                  <Text ellipsis style={{ width: '100%', display: 'block' }} title={asset.fileName}>
                    {asset.fileName}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {formatSize(asset.fileSize)}
                  </Text>
                </div>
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

export default MyAssets;
