import { Spin, Empty, Button, Upload, message } from 'antd';
import { ReloadOutlined, UploadOutlined } from '@ant-design/icons';
import { usePagination } from '@/shared/hooks/usePagination';
import { getMyAssets, uploadAsset } from '@/shared/api/asset';
import { useEditorStore } from '../../store/editorStore';
import { elementRegistry } from '../../elements';
import styles from './ElementPanel.module.scss';

export const AssetPanel = () => {
  const { addElement, canvasSize } = useEditorStore();

  const {
    data: assets,
    loading,
    error,
    refresh,
  } = usePagination((page, size) => getMyAssets(page, size), {
    defaultPageSize: 20
  });

  const handleUpload = async (file: File) => {
    try {
      await uploadAsset(file);
      message.success('上传成功');
      refresh();
      return false; // 阻止默认上传行为
    } catch (error) {
      console.error('上传失败:', error);
      message.error('上传失败');
      return false;
    }
  };

  const handleAddAsset = (url: string) => {
    const imageDefinition = elementRegistry.get('image');
    if (!imageDefinition) return;

    // 计算中心位置
    const centerPos = {
      x: Math.round((canvasSize.width - imageDefinition.defaultSize.width) / 2),
      y: Math.round((canvasSize.height - imageDefinition.defaultSize.height) / 2),
    };

    // 创建元素实例
    const element = imageDefinition.createDefault({
      src: url,
      position: centerPos,
    });

    addElement(element);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '12px 12px 0' }}>
        <Upload
          beforeUpload={handleUpload}
          showUploadList={false}
          accept="image/*"
        >
          <Button icon={<UploadOutlined />} block>
            上传素材
          </Button>
        </Upload>
      </div>

      {loading ? (
        <div style={{ padding: 20, textAlign: 'center' }}>
          <Spin />
        </div>
      ) : error ? (
        <div style={{ padding: 20, textAlign: 'center' }}>
          <p style={{ color: '#ff4d4f', fontSize: 12 }}>加载失败</p>
          <Button icon={<ReloadOutlined />} onClick={refresh} size="small">
            重试
          </Button>
        </div>
      ) : assets.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无素材，请先上传"
          style={{ margin: '20px 0' }}
        />
      ) : (
        <div className={styles.elementGrid} style={{ padding: '12px 4px', flex: 1, overflowY: 'auto' }}>
          {assets.map((asset) => (
            <div
              key={asset.id}
              className={styles.elementItem}
              style={{ height: 'auto', padding: 8 }}
              onClick={() => handleAddAsset(asset.fileUrl)}
            >
              <div
                style={{
                  width: '100%',
                  height: 80,
                  backgroundImage: `url(${asset.fileUrl})`,
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  marginBottom: 4,
                }}
              />
              <span
                className={styles.elementLabel}
                style={{
                  fontSize: 10,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  width: '100%',
                  textAlign: 'center'
                }}
                title={asset.fileName}
              >
                {asset.fileName}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
