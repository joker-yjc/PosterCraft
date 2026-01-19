import { Modal, List, Space, Button, Typography, Tag, Divider, QRCode, Popconfirm, message, Empty } from 'antd';
import {
  CopyOutlined,
  LinkOutlined,
  EyeOutlined,
  StopOutlined,
  RocketOutlined,
  DeleteOutlined,
  HistoryOutlined,
  FormOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Artwork, PublishRecord } from '@/shared/types';
import styles from './PublishHistoryModal.module.scss';

const { Text, Link } = Typography;

interface Props {
  artwork: Artwork | null;
  open: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export const PublishHistoryModal = ({ artwork, open, onClose, onUpdate }: Props) => {
  const [expandedRecordId, setExpandedRecordId] = useState<string | null>(null);
  const navigate = useNavigate();

  if (!artwork) return null;

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    message.success('链接已复制');
  };

  const handleViewFormData = (artworkId: string) => {
    navigate(`/forms/${artworkId}`);
    onClose(); // 关闭弹窗
  };

  const handleToggleStatus = async (record: PublishRecord) => {
    const newStatus = record.status === 'published' ? 'offline' : 'published';
    message.info(newStatus === 'published' ? '重新发布暂未接入后端' : '下线暂未接入后端');
  };

  const handleDeleteRecord = async () => {
    try {
      message.success('已删除');
      onUpdate();
    } catch {
      message.error('删除失败');
    }
  };

  const handlePreview = (record: PublishRecord) => {
    window.open(record.publishUrl, '_blank');
  };

  const toggleExpand = (recordId: string) => {
    setExpandedRecordId(expandedRecordId === recordId ? null : recordId);
  };

  const getStatusTag = (status: 'published' | 'offline') => {
    return status === 'published' ? (
      <Tag color="success">已发布</Tag>
    ) : (
      <Tag color="default">已下线</Tag>
    );
  };

  return (
    <Modal
      title={
        <Space>
          <HistoryOutlined />
          <span>发布历史</span>
          <Text type="secondary" style={{ fontSize: 14, fontWeight: 'normal' }}>
            {artwork.title}
          </Text>
        </Space>
      }
      open={open}
      onCancel={onClose}
      width={800}
      footer={[
        <Button key="close" onClick={onClose}>
          关闭
        </Button>,
      ]}
    >
      <div className={styles.container}>
        {artwork.publishHistory.length === 0 ? (
          <Empty description="暂无发布记录" />
        ) : (
          <List
            dataSource={artwork.publishHistory}
            renderItem={(record) => {
              const isExpanded = expandedRecordId === record.id;

              return (
                <List.Item className={styles.listItem}>
                  <div className={styles.recordCard}>
                    {/* 头部信息 */}
                    <div className={styles.header}>
                      <Space size="large">
                        <div>
                          <Text strong>版本 {record.version}</Text>
                          {getStatusTag(record.status)}
                        </div>
                        <div>
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            发布时间：{new Date(record.publishTime).toLocaleString()}
                          </Text>
                        </div>
                      </Space>
                      <Space>
                        <Button
                          size="small"
                          icon={<EyeOutlined />}
                          onClick={() => handlePreview(record)}
                        >
                          预览
                        </Button>
                        <Button
                          size="small"
                          onClick={() => toggleExpand(record.id)}
                        >
                          {isExpanded ? '收起详情' : '展开详情'}
                        </Button>
                      </Space>
                    </div>

                    {/* 基本信息 */}
                    <div className={styles.basicInfo}>
                      <div>
                        <Text type="secondary">标题：</Text>
                        <Text>{record.title}</Text>
                      </div>
                      {record.description && (
                        <div>
                          <Text type="secondary">描述：</Text>
                          <Text>{record.description}</Text>
                        </div>
                      )}
                      <div className={styles.stats}>
                        <Space size="large">
                          <div>
                            <EyeOutlined style={{ color: '#1890ff', marginRight: 4 }} />
                            <Text type="secondary">浏览 </Text>
                            <Text strong>{record.viewCount}</Text>
                          </div>
                          <div>
                            <CopyOutlined style={{ color: '#52c41a', marginRight: 4 }} />
                            <Text type="secondary">复制 </Text>
                            <Text strong>{record.copyCount}</Text>
                          </div>
                        </Space>
                      </div>
                    </div>

                    {/* 展开的详细信息 */}
                    {isExpanded && (
                      <>
                        <Divider style={{ margin: '12px 0' }} />
                        <div className={styles.detailInfo}>
                          {/* 发布链接 */}
                          <div className={styles.linkSection}>
                            <div className={styles.linkItem}>
                              <Text strong>
                                <LinkOutlined /> 轻量级页面
                              </Text>
                              <div className={styles.linkContent}>
                                <Link href={record.publishUrl} target="_blank">
                                  {record.publishUrl}
                                </Link>
                                <Button
                                  size="small"
                                  icon={<CopyOutlined />}
                                  onClick={() => handleCopyUrl(record.publishUrl)}
                                >
                                  复制
                                </Button>
                              </div>
                            </div>

                            <div className={styles.linkItem}>
                              <Text strong>
                                <LinkOutlined /> 详情页面
                              </Text>
                              <div className={styles.linkContent}>
                                <Link href={record.detailUrl} target="_blank">
                                  {record.detailUrl}
                                </Link>
                                <Button
                                  size="small"
                                  icon={<CopyOutlined />}
                                  onClick={() => handleCopyUrl(record.detailUrl)}
                                >
                                  复制
                                </Button>
                              </div>
                            </div>
                          </div>

                          {/* 二维码 */}
                          <div className={styles.qrSection}>
                            <Text strong>扫码访问</Text>
                            <div className={styles.qrCode}>
                              <QRCode value={record.publishUrl} size={120} />
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* 操作按钮 */}
                    <div className={styles.actions}>
                      <Button
                        size="small"
                        icon={<FormOutlined />}
                        onClick={() => handleViewFormData(artwork.id)}
                      >
                        查看表单数据
                      </Button>
                      {record.status === 'published' ? (
                        <Popconfirm
                          title="确认下线"
                          description="下线后用户将无法访问"
                          onConfirm={() => handleToggleStatus(record)}
                          okText="确认"
                          cancelText="取消"
                        >
                          <Button size="small" icon={<StopOutlined />}>
                            下线
                          </Button>
                        </Popconfirm>
                      ) : (
                        <Button
                          size="small"
                          icon={<RocketOutlined />}
                          onClick={() => handleToggleStatus(record)}
                        >
                          重新发布
                        </Button>
                      )}
                      <Popconfirm
                        title="删除此发布"
                        description="删除后无法恢复，是否继续？"
                        onConfirm={() => handleDeleteRecord()}
                        okText="确认删除"
                        cancelText="取消"
                        okButtonProps={{ danger: true }}
                      >
                        <Button size="small" danger icon={<DeleteOutlined />}>
                          删除
                        </Button>
                      </Popconfirm>
                    </div>
                  </div>
                </List.Item>
              );
            }}
          />
        )}
      </div>
    </Modal>
  );
};
