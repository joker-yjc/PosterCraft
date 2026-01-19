import { Form, Input, Button, Card, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useRequest } from 'ahooks';
import { useAuthStore } from '../store/authStore';
import type { LoginResponse } from '@/shared/types';
import { login as loginApi } from '@/shared/api/auth';
import styles from './Login.module.scss';

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();

  const { run: login, loading } = useRequest<LoginResponse, [LoginForm]>(
    async (values: LoginForm) => {
      // 使用封装好的登录 API，内部统一处理请求与类型
      const res = await loginApi(values);
      return res;
    },
    {
      manual: true,
      debounceWait: 500,
      debounceLeading: true,
      onSuccess: (res) => {
        // 使用解包后的登录结果更新本地认证状态
        setAuth(res.user, res.accessToken);
        message.success('登录成功');
        navigate('/artworks');
      },
      onError: (error) => {
        // 错误已在 request 拦截器中处理，这里可以做额外处理
        console.error('Login error:', error);
      },
    }
  );

  return (
    <div className={styles.container}>
      <Card title="登录 PosterCraft" className={styles.card}>
        <Form
          name="login"
          onFinish={login}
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
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password size="large" placeholder="请输入密码" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block size="large">
              登录
            </Button>
          </Form.Item>

          <div className={styles.footer}>
            还没有账号？<Link to="/register">立即注册</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
