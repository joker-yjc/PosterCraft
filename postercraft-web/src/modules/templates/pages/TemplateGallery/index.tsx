import { Card, Row, Col, Input, Select, Typography, Space, Tag, Avatar, Button, Pagination, message } from 'antd';
import { SearchOutlined, UserOutlined, EditOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TemplateCategory } from '@/shared/types';
import { TEMPLATE_CATEGORIES } from '@/shared/constants';
import { getPublicTemplatesPaginated } from '@/shared/services/templateService';
import { useTemplate } from '@/shared/api/templates';
import DataStateWrapper from '@/shared/components/DataStateWrapper';
import { usePagination } from '@/shared/hooks/usePagination';

const { Search } = Input;
const { Meta } = Card;
const { Text } = Typography;

const TemplateGallery = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<TemplateCategory | undefined>(undefined);
  const [searchText, setSearchText] = useState('');

  const {
    data: templates,
    loading,
    error,
    total,
    current,
    pageSize,
    onChange,
    run,
    refresh
  } = usePagination(
    (page, size, params) => getPublicTemplatesPaginated(page, size, params),
    {
      manual: true,
      defaultParams: { category: undefined as TemplateCategory | undefined, searchText: '' },
      defaultPageSize: 12,
    }
  );

  useEffect(() => {
    run({ category, searchText });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, searchText]);

  const handleUseTemplate = async (id: string) => {
    try {
      const { artworkId } = await useTemplate(id);
      message.success('已创建作品，正在跳转编辑器...');
      navigate(`/editor/${artworkId}?type=artwork`);
    } catch (error) {
      console.error('Use template error:', error);
      // 错误已在 request.ts 中统一处理
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>模板广场</h1>

      <div style={{ marginBottom: 24, display: 'flex', gap: 16 }}>
        <Search
          placeholder="搜索模板"
          prefix={<SearchOutlined />}
          style={{ width: 300 }}
          onSearch={setSearchText}
          allowClear
        />
        <Select
          placeholder="选择分类"
          style={{ width: 200 }}
          value={category}
          onChange={setCategory}
          allowClear
          options={TEMPLATE_CATEGORIES}
        />
      </div>

      <DataStateWrapper
        loading={loading}
        error={error}
        empty={!loading && templates.length === 0}
        emptyConfig={{
          description: '没有找到相关模板',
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
                    onClick={() => handleUseTemplate(template.id)}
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
                    <Tag
                      color="blue"
                      style={{ position: 'absolute', top: 8, right: 8, margin: 0 }}
                    >
                      {TEMPLATE_CATEGORIES.find(c => c.value === template.category)?.label || '其他'}
                    </Tag>
                  </div>
                }
                actions={[
                  <Button type="link" icon={<EditOutlined />} onClick={() => handleUseTemplate(template.id)}>
                    使用模板
                  </Button>
                ]}
              >
                <Meta
                  avatar={<Avatar icon={<UserOutlined />} src={template.user?.avatar} />}
                  title={template.title}
                  description={
                    <Space direction="vertical" size={0} style={{ width: '100%' }}>
                      <Text type="secondary" ellipsis style={{ width: '100%' }}>
                        {template.description || '暂无描述'}
                      </Text>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 4 }}>
                        <Text type="secondary">{template.user?.nickname || '官方'}</Text>
                        <Text type="secondary">使用 {template.useCount} 次</Text>
                      </div>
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

export default TemplateGallery;
