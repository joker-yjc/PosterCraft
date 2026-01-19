import { Modal, Form, Input, message } from 'antd';
import { useRequest } from 'ahooks';
import { changePassword as changePasswordApi } from '@/shared/api/auth';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface ChangePasswordForm {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const ChangePasswordModal = ({ open, onClose }: Props) => {
  const [form] = Form.useForm();

  const { run: changePassword, loading } = useRequest(
    async (values: ChangePasswordForm) => {
      // 调用统一封装的修改密码接口，仅关心是否成功
      return changePasswordApi({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
    },
    {
      manual: true,
      debounceWait: 500,
      debounceLeading: true,
      onSuccess: () => {
        message.success('密码修改成功');
        form.resetFields();
        onClose();
      },
      onError: () => {
        // 错误已在拦截器中处理
      },
    }
  );

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="修改密码"
      open={open}
      onCancel={handleCancel}
      onOk={() => form.submit()}
      confirmLoading={loading}
      okText="确认修改"
      cancelText="取消"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={changePassword}
        autoComplete="off"
      >
        <Form.Item
          label="当前密码"
          name="oldPassword"
          rules={[{ required: true, message: '请输入当前密码' }]}
        >
          <Input.Password placeholder="请输入当前密码" />
        </Form.Item>

        <Form.Item
          label="新密码"
          name="newPassword"
          rules={[
            { required: true, message: '请输入新密码' },
            { min: 6, message: '密码至少 6 位' },
          ]}
        >
          <Input.Password placeholder="请输入新密码（至少6位）" />
        </Form.Item>

        <Form.Item
          label="确认新密码"
          name="confirmPassword"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: '请确认新密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="请再次输入新密码" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
