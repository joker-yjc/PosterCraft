import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Spin } from 'antd';
import { defaultMainPath, fullscreenPages, mainLayoutPages } from './routeConfig';
import { RequireAuth } from '@/modules/auth/components/RequireAuth';

const MainLayout = lazy(() => import('@/shared/components/Layout/MainLayout'));

// 加载中组件
const PageLoading = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh'
  }}>
    <Spin size="large" />
  </div>
);

// 懒加载包装器
const lazyLoad = (Component: React.LazyExoticComponent<React.ComponentType>) => (
  <Suspense fallback={<PageLoading />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  // 1. 公开页面 (登录、注册、预览等)
  ...fullscreenPages.map((p) => ({
    path: p.path,
    element: lazyLoad(p.component),
  })),

  // 2. 需要登录的页面 (MainLayout 下的子路由)
  {
    path: '/',
    element: <RequireAuth />,
    children: [
      {
        element: lazyLoad(MainLayout),
        children: [
          {
            index: true,
            element: <Navigate to={defaultMainPath} replace />,
          },
          ...mainLayoutPages.map((p) => ({
            path: p.path.replace(/^\//, ''),
            element: lazyLoad(p.component),
          })),
        ],
      },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
