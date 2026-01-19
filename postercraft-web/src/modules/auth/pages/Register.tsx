import { Form, Input, Button, Card, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useRequest } from 'ahooks';
import { register as registerApi } from '@/shared/api/auth';
import styles from './Login.module.scss';

interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
}

const Register = () => {
  const navigate = useNavigate();

  const { run: register, loading } = useRequest(
    async (values: RegisterForm) => {
      // 使用统一封装的注册 API，避免各处重复拼接请求参数
      return registerApi({
        email: values.email,
        password: values.password,
        nickname: values.nickname,
      });
    },
    {
      manual: true,
      debounceWait: 500,
      debounceLeading: true,
      onSuccess: () => {
        message.success('注册成功，请登录');
        navigate('/login');
      },
      onError: (error) => {
        console.error('注册失败:', error);
      },
    }
  );

  return (
    <div className={styles.container}>
      <Card title="注册 PosterCraft" className={styles.card}>
        <Form
          name="register"
          onFinish={register}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input size="large" placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            label="昵称"
            name="nickname"
            rules={[{ required: true, message: '请输入昵称' }]}
          >
            <Input size="large" placeholder="请输入昵称" />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少 6 位' },
            ]}
          >
            <Input.Password size="large" placeholder="请输入密码" />
          </Form.Item>

          <Form.Item
            label="确认密码"
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password size="large" placeholder="请再次输入密码" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block size="large">
              注册
            </Button>
          </Form.Item>

          <div className={styles.footer}>
            已有账号？<Link to="/login">立即登录</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
