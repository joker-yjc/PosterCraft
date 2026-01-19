import { useState, useEffect } from 'react';
import { Modal, Form, Input, message } from 'antd';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (config: { title: string }) => Promise<{ id: string }>;
  initialTitle?: string; // 编辑态回显标题
  isEditing?: boolean; // 是否为编辑态
}

/**
 * 保存作品弹窗（简化版，只配置标题）
 */
export const PublishModal = ({ open, onClose, onSave, initialTitle, isEditing }: Props) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 编辑态回显数据
  useEffect(() => {
    if (open && initialTitle) {
      form.setFieldsValue({ title: initialTitle });
    }
  }, [open, initialTitle, form]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await onSave({ title: values.title });

      if (isEditing) {
        message.success('作品已更新');
      } else {
        message.success('作品已保存（草稿）');
      }

      form.resetFields();
      onClose();
    } catch (error) {
      console.error('Save artwork error:', error);
      // 错误已在 request.ts 中统一处理
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="保存作品"
      open={open}
      onCancel={handleClose}
      onOk={handleSave}
      confirmLoading={loading}
      width={500}
      okText="保存"
      cancelText="取消"
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Form.Item
          name="title"
          label="作品标题"
          rules={[
            { required: true, message: '请输入作品标题' },
            { max: 100, message: '标题不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入作品标题" />
        </Form.Item>

        <div style={{ fontSize: 12, color: '#999', marginTop: -8 }}>
          💡 提示：作品将以草稿状态保存，您可以在“我的作品”页面选择上线
        </div>
      </Form>
    </Modal>
  );
};
