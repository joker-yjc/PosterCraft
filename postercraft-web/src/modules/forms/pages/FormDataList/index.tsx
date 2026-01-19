import { Table, Card, Button, Empty, Popconfirm, message, Space, Tag } from 'antd';
import { DownloadOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import { usePagination } from '@/shared/hooks/usePagination';
import type { FormSubmission } from '@/shared/types';
import {
  getFormSubmissionsPaginated,
  exportToCSV,
  downloadCSV,
  deleteFormSubmission,
  batchDeleteFormSubmissions,
} from '@/shared/services/formSubmissionService';
import { useState } from 'react';
import type { TableColumnsType } from 'antd';

const FormDataList = () => {
  const { artworkId } = useParams();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const {
    data: submissions,
    loading,
    total,
    current,
    pageSize,
    onChange,
    refresh,
  } = usePagination((page, size) => getFormSubmissionsPaginated(artworkId || '', page, size), {
    defaultPageSize: 10,
    refreshDeps: [artworkId],
    manual: false,
  });

  // 导出 CSV
  const handleExport = () => {
    if (!submissions || submissions.length === 0) {
      message.warning('暂无数据可导出');
      return;
    }

    const csv = exportToCSV(submissions);
    const filename = `form-data-${artworkId}-${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(csv, filename);
    message.success('导出成功');
  };

  // 删除单条记录
  const handleDelete = async (id: string) => {
    try {
      await deleteFormSubmission(id);
      message.success('删除成功');
      refresh();
    } catch {
      message.error('删除失败');
    }
  };

  // 批量删除
  const handleBatchDelete = async () => {
    try {
      const { deletedCount } = await batchDeleteFormSubmissions(
        selectedRowKeys as string[]
      );
      message.success(`已删除 ${deletedCount} 条记录`);
      setSelectedRowKeys([]);
      refresh();
    } catch {
      message.error('批量删除失败');
    }
  };

  // 表格列定义
  const columns: TableColumnsType<FormSubmission> = [
    {
      title: '提交时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (text: string) => new Date(text).toLocaleString('zh-CN'),
    },
    {
      title: '表单数据',
      dataIndex: 'formData',
      key: 'formData',
      render: (data: Record<string, unknown>) => (
        <Space direction="vertical" size={4}>
          {Object.entries(data).map(([key, value]) => (
            <div key={key}>
              <Tag color="blue">{key}</Tag>
              <span>{String(value)}</span>
            </div>
          ))}
        </Space>
      ),
    },
    {
      title: 'IP 地址',
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      width: 150,
      render: (text: string | null) => text || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Popconfirm
          title="确认删除"
          description="删除后无法恢复，是否继续？"
          onConfirm={() => handleDelete(record.id)}
          okText="确认"
          cancelText="取消"
          okButtonProps={{ danger: true }}
        >
          <Button type="link" danger icon={<DeleteOutlined />}>
            删除
          </Button>
        </Popconfirm>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>表单数据</h1>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={refresh}>
            刷新
          </Button>
          {selectedRowKeys.length > 0 && (
            <Popconfirm
              title="批量删除"
              description={`确认删除选中的 ${selectedRowKeys.length} 条记录？`}
              onConfirm={handleBatchDelete}
              okText="确认"
              cancelText="取消"
              okButtonProps={{ danger: true }}
            >
              <Button danger icon={<DeleteOutlined />}>
                批量删除 ({selectedRowKeys.length})
              </Button>
            </Popconfirm>
          )}
          <Button type="primary" icon={<DownloadOutlined />} onClick={handleExport}>
            导出CSV
          </Button>
        </Space>
      </div>

      <Card>
        <Table<FormSubmission>
          rowKey="id"
          columns={columns}
          dataSource={submissions || []}
          loading={loading}
          rowSelection={rowSelection}
          pagination={{
            current,
            pageSize,
            total,
            onChange,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
          locale={{ emptyText: <Empty description="暂无表单数据" /> }}
        />
      </Card>
    </div>
  );
};

export default FormDataList;
