import { Card, Button, Row, Col, Typography, Space, Pagination, Popconfirm, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, GlobalOutlined, EyeInvisibleOutlined, CopyOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Template } from '@/shared/types';
import { getMyTemplatesPaginated, deleteTemplate, publishTemplate, unpublishTemplate, duplicateTemplate } from '@/shared/services/templateService';
import DataStateWrapper from '@/shared/components/DataStateWrapper';
import { usePagination } from '@/shared/hooks/usePagination';

const { Meta } = Card;
const { Text } = Typography;

const MyTemplates = () => {
  const navigate = useNavigate();
  const {
    data: templates,
    loading,
    error,
    total,
    current,
    pageSize,
    onChange,
    refresh,
  } = usePagination((page, size) => getMyTemplatesPaginated(page, size), {
    defaultPageSize: 12,
  });

  const handleEdit = (id: string) => {
    navigate(`/editor/${id}`);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTemplate(id);
      message.success('删除成功');
      refresh();
    } catch {
      // 错误已在 request.ts 中统一处理，这里只需捕获防止崩溃
    }
  };

  const handleTogglePublish = async (template: Template) => {
    try {
      if (template.isPublic) {
        await unpublishTemplate(template.id);
        message.success('已取消发布');
      } else {
        await publishTemplate(template.id);
        message.success('已发布到模板广场');
      }
      await refresh();
    } catch {
      // 错误已在 request.ts 中统一处理
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      const newTemplate = await duplicateTemplate(id);
      message.success('复制成功');
      navigate(`/editor/${newTemplate.id}`);
    } catch {
      // 错误已在 request.ts 中统一处理
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>我的模板</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/editor')}
        >
          创建模板
        </Button>
      </div>

      <DataStateWrapper
        loading={loading}
        error={error}
        empty={!loading && templates.length === 0}
        emptyConfig={{
          description: '暂无模板，去创建第一个吧',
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
          {templates.map((template) => (
            <Col xs={24} sm={12} md={8} lg={6} key={template.id}>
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
                    onClick={() => handleEdit(template.id)}
                  >
                    {template.thumbnail ? (
                      <img
                        alt={template.title}
                        src={template.thumbnail}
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
                      {template.isPublic ? (
                        <Tag color="success">已发布</Tag>
                      ) : (
                        <Tag>私有</Tag>
                      )}
                    </div>
                  </div>
                }
                actions={[
                  <EditOutlined key="edit" onClick={() => handleEdit(template.id)} />,
                  <Popconfirm
                    key="duplicate"
                    title="复制模板"
                    description="将创建该模板的副本，是否继续？"
                    onConfirm={() => handleDuplicate(template.id)}
                    okText="确认复制"
                    cancelText="取消"
                  >
                    <CopyOutlined title="复制模板" />
                  </Popconfirm>,
                  template.isPublic ? (
                    <Popconfirm
                      key="unpublish"
                      title="取消发布"
                      description="取消后将从模板广场移除，是否继续？"
                      onConfirm={() => handleTogglePublish(template)}
                      okText="确认取消"
                      cancelText="取消"
                      okButtonProps={{ danger: true }}
                    >
                      <EyeInvisibleOutlined title="取消发布" />
                    </Popconfirm>
                  ) : (
                    <Popconfirm
                      key="publish"
                      title="发布到模板广场"
                      description="发布后其他用户可以查看和使用这个模板，是否继续？"
                      onConfirm={() => handleTogglePublish(template)}
                      okText="确认发布"
                      cancelText="取消"
                    >
                      <GlobalOutlined title="发布到模板广场" />
                    </Popconfirm>
                  ),
                  <Popconfirm
                    key="delete"
                    title="删除模板"
                    description="删除后无法恢复，是否继续？"
                    onConfirm={() => handleDelete(template.id)}
                    okText="确认删除"
                    cancelText="取消"
                    okButtonProps={{ danger: true }}
                  >
                    <DeleteOutlined />
                  </Popconfirm>,
                ]}
              >
                <Meta
                  title={template.title}
                  description={
                    <Space direction="vertical" size={0}>
                      <Text type="secondary" ellipsis style={{ width: '100%' }}>
                        {template.description || '暂无描述'}
                      </Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        更新于: {new Date(template.updatedAt).toLocaleDateString()}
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

export default MyTemplates;
