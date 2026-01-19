import { Modal, Form, Input, Select, Switch, message } from 'antd';
import { useState, useEffect } from 'react';
import type { TemplateCategory } from '@/shared/types';
import { TEMPLATE_CATEGORIES } from '@/shared/constants';
import { useEditorStore } from '@/modules/editor/store/editorStore';
import { createTemplate, publishTemplate, updateTemplate } from '@/shared/services/templateService';
import styles from './SaveAsTemplateModal.module.scss';

const { TextArea } = Input;

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess?: (id: string) => void;
  templateId?: string; // 编辑态模板ID
  initialData?: {
    title: string;
    description?: string;
    category: TemplateCategory;
    tags?: string[];
    isPublic?: boolean;
  };
}

interface FormValues {
  title: string;
  description: string;
  category: TemplateCategory;
  tags: string;
  publishToGallery: boolean;
}

export const SaveAsTemplateModal = ({ open, onClose, onSuccess, templateId, initialData }: Props) => {
  const [form] = Form.useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const getCanvasData = useEditorStore((state) => state.getCanvasData);

  // 编辑态回显数据
  useEffect(() => {
    if (open && initialData) {
      form.setFieldsValue({
        title: initialData.title,
        description: initialData.description || '',
        category: initialData.category,
        tags: initialData.tags?.join(', ') || '',
        publishToGallery: initialData.isPublic || false,
      });
    }
  }, [open, initialData, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 获取当前画布数据
      const canvasData = getCanvasData();

      // 解析标签
      const tags = values.tags
        ? values.tags.split(/[,，\s]+/).filter(Boolean)
        : undefined;

      if (templateId) {
        // 编辑模式：更新现有模板
        await updateTemplate(templateId, {
          title: values.title,
          description: values.description,
          category: values.category,
          tags,
          canvasData,
          isPublic: values.publishToGallery,
        });

        message.success('模板已更新');
        onSuccess?.(templateId);
      } else {
        // 新建模式：创建新模板
        const template = await createTemplate(canvasData, {
          title: values.title,
          description: values.description,
          category: values.category,
          tags,
        });

        // 如果选择发布到模板广场
        if (values.publishToGallery) {
          await publishTemplate(template.id);
          message.success('已保存为模板并发布到模板广场');
        } else {
          message.success('已保存为模板');
        }

        onSuccess?.(template.id);
      }

      form.resetFields();
      onClose();
    } catch (error) {
      console.error('保存模板失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={templateId ? '更新模板' : '保存为模板'}
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={600}
      okText="保存"
      cancelText="取消"
    >
      <div className={styles.container}>
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            publishToGallery: false,
          }}
        >
          <Form.Item
            name="title"
            label="模板名称"
            rules={[
              { required: true, message: '请输入模板名称' },
              { max: 50, message: '模板名称不能超过50个字符' },
            ]}
          >
            <Input placeholder="请输入模板名称" />
          </Form.Item>

          <Form.Item
            name="description"
            label="模板描述"
            rules={[{ max: 200, message: '描述不能超过200个字符' }]}
          >
            <TextArea
              placeholder="请简单描述模板的用途和特点"
              rows={3}
              showCount
              maxLength={200}
            />
          </Form.Item>

          <Form.Item
            name="category"
            label="模板分类"
            rules={[{ required: true, message: '请选择模板分类' }]}
          >
            <Select placeholder="请选择分类" options={TEMPLATE_CATEGORIES} />
          </Form.Item>

          <Form.Item
            name="tags"
            label="标签"
            extra="多个标签用逗号或空格分隔"
          >
            <Input placeholder="例如：促销、活动、春节" />
          </Form.Item>

          <Form.Item
            name="publishToGallery"
            label="发布到模板广场"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <div className={styles.tip}>
            <p>💡 提示：</p>
            <ul>
              <li>保存为模板后，可以在"我的模板"中查看和管理</li>
              <li>发布到模板广场后，其他用户可以使用你的模板</li>
              <li>可以随时在"我的模板"中取消发布</li>
            </ul>
          </div>
        </Form>
      </div>
    </Modal>
  );
};
