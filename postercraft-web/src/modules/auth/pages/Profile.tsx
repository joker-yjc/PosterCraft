import { Card, Descriptions, Avatar, Button, Upload, Form, Input, message, Progress } from 'antd';
import { UserOutlined, CameraOutlined, SaveOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useRequest } from 'ahooks';
import { useAuthStore } from '@/modules/auth/store/authStore';
import type { User } from '@/shared/types';
import { uploadFile } from '@/shared/api/upload';
import { updateProfile as updateProfileApi } from '@/shared/api/auth';
import { ChangePasswordModal } from '../components/ChangePasswordModal';
import styles from './Profile.module.scss';

const Profile = () => {
  const { user, updateUser } = useAuthStore();
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  // 计算存储空间使用百分比（假设总空间为 1GB）
  const totalStorage = 1024 * 1024 * 1024; // 1GB
  const storagePercent = user?.storageUsed ? (user.storageUsed / totalStorage) * 100 : 0;
  const storageUsedMB = user?.storageUsed ? (user.storageUsed / (1024 * 1024)).toFixed(2) : '0';
  const totalStorageMB = (totalStorage / (1024 * 1024)).toFixed(0);

  const handleAvatarUpload = async (file: File) => {
    setUploading(true);
    try {
      // 1. 上传文件获取 URL
      const { url } = await uploadFile(file);

      // 2. 调用统一封装的更新资料接口，仅传入头像字段
      const updatedUser = await updateProfileApi({ avatar: url });

      // 3. 使用最新的用户信息更新本地状态
      updateUser(updatedUser);
      message.success('头像更新成功');
    } catch (error) {
      console.error(error);
      message.error('头像上传失败');
    } finally {
      setUploading(false);
    }
    return false; // 阻止自动上传
  };

  const { run: updateProfile, loading: updateLoading } = useRequest<User, [{ nickname: string }]>(
    async (values: { nickname: string }) => {
      // 提交昵称修改，仍然复用统一封装的更新资料接口
      const res = await updateProfileApi({ nickname: values.nickname });
      return res;
    },
    {
      manual: true,
      debounceWait: 500,
      debounceLeading: true,
      onSuccess: (res) => {
        // 使用最新的用户信息更新本地状态
        updateUser(res);
        message.success('个人信息更新成功');
        setEditing(false);
      },
      onError: () => {
        // 错误已在拦截器处理
      },
    }
  );

  const handleCancel = () => {
    form.setFieldsValue({ nickname: user?.nickname });
    setEditing(false);
  };

  return (
    <div className={styles.container}>
      <Card title="个人信息" extra={
        !editing && (
          <Button type="primary" onClick={() => setEditing(true)}>
            编辑资料
          </Button>
        )
      }>
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <Avatar
              size={100}
              src={user?.avatar}
              icon={!user?.avatar && <UserOutlined />}
              style={{ backgroundColor: '#1890ff' }}
            />
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={handleAvatarUpload}
              disabled={uploading}
            >
              <Button
                className={styles.uploadButton}
                icon={<CameraOutlined />}
                loading={uploading}
                size="small"
              >
                {uploading ? '上传中...' : '更换头像'}
              </Button>
            </Upload>
          </div>

          {editing ? (
            <Form
              form={form}
              layout="vertical"
              initialValues={{ nickname: user?.nickname }}
              onFinish={updateProfile}
              style={{ marginTop: 24, maxWidth: 400 }}
            >
              <Form.Item
                label="昵称"
                name="nickname"
                rules={[
                  { required: true, message: '请输入昵称' },
                  { max: 20, message: '昵称不能超过20个字符' },
                ]}
              >
                <Input placeholder="请输入昵称" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={updateLoading} icon={<SaveOutlined />} style={{ marginRight: 8 }}>
                  保存
                </Button>
                <Button onClick={handleCancel}>
                  取消
                </Button>
              </Form.Item>
            </Form>
          ) : (
            <Descriptions column={1} style={{ marginTop: 24 }}>
              <Descriptions.Item label="昵称">
                {user?.nickname || '未设置'}
              </Descriptions.Item>
              <Descriptions.Item label="邮箱">
                {user?.email}
              </Descriptions.Item>
              <Descriptions.Item label="注册时间">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('zh-CN') : '-'}
              </Descriptions.Item>
            </Descriptions>
          )}
        </div>
      </Card>

      <Card title="存储空间" style={{ marginTop: 24 }}>
        <div style={{ padding: '12px 0' }}>
          <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
            <span>已使用空间</span>
            <span>{storageUsedMB} MB / {totalStorageMB} MB</span>
          </div>
          <Progress
            percent={parseFloat(storagePercent.toFixed(2))}
            strokeColor={{
              '0%': '#108ee9',
              '100%': '#87d068',
            }}
          />
          <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
            💡 提示：删除不需要的作品和素材可以释放存储空间
          </div>
        </div>
      </Card>

      <Card title="账号安全" style={{ marginTop: 24 }}>
        <Descriptions column={1}>
          <Descriptions.Item label="登录密码">
            <Button type="link" size="small" onClick={() => setPasswordModalOpen(true)}>
              修改密码
            </Button>
          </Descriptions.Item>
          <Descriptions.Item label="账号状态">
            <span style={{ color: '#52c41a' }}>正常</span>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <ChangePasswordModal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
      />
    </div>
  );
};

export default Profile;
