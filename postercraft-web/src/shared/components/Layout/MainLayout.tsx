import React, { useState, useEffect } from 'react';
import { Layout, Menu, theme, Avatar, Dropdown, Space, Button } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  UserOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { mainMenuPages, pages } from '@/app/routes/routeConfig';
import { useAuthStore } from '@/modules/auth/store/authStore';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMenuKey, setSelectedMenuKey] = useState<string>('');
  const { user, logout } = useAuthStore();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();
  const location = useLocation();

  // 根据当前路径匹配选中的菜单项
  const getSelectedKey = () => {
    const currentPath = location.pathname;

    // 1. 先检查是否直接匹配菜单页面
    const sorted = [...mainMenuPages].sort((a, b) => b.path.length - a.path.length);
    const matchedMenuItem = sorted.find((p) => currentPath.startsWith(p.path));

    if (matchedMenuItem) {
      return matchedMenuItem.key;
    }

    // 2. 如果不是菜单页面，查找是否有配置 parentMenu
    const currentPage = pages.find((p) => {
      // 支持动态路由匹配
      const pathPattern = p.path.replace(/:[^/]+/g, '[^/]+');
      const regex = new RegExp(`^${pathPattern}$`);
      return regex.test(currentPath);
    });

    if (currentPage?.parentMenu) {
      return currentPage.parentMenu;
    }

    // 3. 如果都没有，返回之前选中的菜单（从 sessionStorage 读取）
    const lastSelectedKey = sessionStorage.getItem('lastSelectedMenuKey');
    if (lastSelectedKey && mainMenuPages.some(p => p.key === lastSelectedKey)) {
      return lastSelectedKey;
    }

    // 4. 最后才返回第一个菜单
    return mainMenuPages[0]?.key ?? '';
  };

  // 监听路由变化，更新选中的菜单
  useEffect(() => {
    const newKey = getSelectedKey();
    setSelectedMenuKey(newKey);

    // 如果当前页面是菜单页面，保存到 sessionStorage
    const isMenuPage = mainMenuPages.some(p => location.pathname.startsWith(p.path));
    if (isMenuPage) {
      sessionStorage.setItem('lastSelectedMenuKey', newKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // 处理菜单点击
  const handleMenuClick = ({ key }: { key: string }) => {
    const item = mainMenuPages.find((p) => p.key === key);
    if (item) {
      sessionStorage.setItem('lastSelectedMenuKey', key);
      navigate(item.path);
    }
  };

  // 用户下拉菜单
  const userMenu = {
    items: [
      {
        key: 'profile',
        label: '个人中心',
        icon: <UserOutlined />,
        onClick: () => navigate('/profile'),
      },
      {
        type: 'divider',
      } as const,
      {
        key: 'logout',
        label: '退出登录',
        icon: <LogoutOutlined />,
        danger: true,
        onClick: () => {
          logout();
          navigate('/login');
        },
      },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
        <div style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          padding: collapsed ? 0 : '0 24px',
          overflow: 'hidden',
          transition: 'all 0.2s'
        }}>
          <div style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
            borderRadius: 6,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 18
          }}>P</div>
          {!collapsed && (
            <span style={{
              marginLeft: 12,
              fontSize: 18,
              fontWeight: 600,
              color: '#333',
              whiteSpace: 'nowrap'
            }}>PosterCraft</span>
          )}
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[selectedMenuKey]}
          onClick={handleMenuClick}
          items={mainMenuPages.map((p) => ({
            key: p.key,
            icon: p.menu?.icon,
            label: p.menu?.label,
          }))}
          style={{ borderRight: 0 }}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 24 }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />

          <Dropdown menu={userMenu}>
            <Space style={{ cursor: 'pointer' }}>
              <Avatar
                src={user?.avatar}
                icon={!user?.avatar && <UserOutlined />}
                style={{ backgroundColor: '#1890ff' }}
              />
              <span style={{ color: '#333' }}>{user?.nickname || user?.email || 'User'}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            overflowY: 'auto'
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
