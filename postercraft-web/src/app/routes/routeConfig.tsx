import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent, ReactNode } from 'react';
import {
  AppstoreOutlined,
  FileProtectOutlined,
  PictureOutlined,
  ShopOutlined,
} from '@ant-design/icons';

export type LayoutMode = 'main' | 'fullscreen';

export type PageConfig = {
  key: string;
  layout: LayoutMode;
  path: string;
  component: LazyExoticComponent<ComponentType>;
  menu?: {
    label: string;
    icon: ReactNode;
  };
  parentMenu?: string; // 父级菜单的 key，用于子页面高亮对应的菜单
};

export const pages: PageConfig[] = [
  {
    key: 'login',
    layout: 'fullscreen',
    path: '/login',
    component: lazy(() => import('@/modules/auth/pages/Login')),
  },
  {
    key: 'register',
    layout: 'fullscreen',
    path: '/register',
    component: lazy(() => import('@/modules/auth/pages/Register')),
  },
  {
    key: 'editor',
    layout: 'fullscreen',
    path: '/editor',
    component: lazy(() => import('@/modules/editor/pages/Editor')),
  },
  {
    key: 'editor-id',
    layout: 'fullscreen',
    path: '/editor/:id',
    component: lazy(() => import('@/modules/editor/pages/Editor')),
  },
  {
    key: 'published',
    layout: 'fullscreen',
    path: '/p/:publishUrl',
    component: lazy(() => import('@/modules/publish/pages/PublishedPage')),
  },
  {
    key: 'preview',
    layout: 'fullscreen',
    path: '/preview',
    component: lazy(() => import('@/modules/preview/pages/Preview')),
  },
  {
    key: 'artwork-view',
    layout: 'fullscreen',
    path: '/artwork/:id',
    component: lazy(() => import('@/modules/artwork/pages/ArtworkView')),
  },
  {
    key: 'templates-gallery',
    layout: 'main',
    path: '/templates',
    component: lazy(() => import('@/modules/templates/pages/TemplateGallery')),
    menu: {
      label: '模板广场',
      icon: <ShopOutlined />,
    },
  },
  {
    key: 'artworks',
    layout: 'main',
    path: '/artworks',
    component: lazy(() => import('@/modules/artworks/pages/MyArtworks')),
    menu: {
      label: '我的作品',
      icon: <AppstoreOutlined />,
    },
  },
  {
    key: 'my-templates',
    layout: 'main',
    path: '/templates/my',
    component: lazy(() => import('@/modules/templates/pages/MyTemplates')),
    menu: {
      label: '我的模板',
      icon: <FileProtectOutlined />,
    },
  },
  {
    key: 'assets',
    layout: 'main',
    path: '/assets',
    component: lazy(() => import('@/modules/assets/pages/MyAssets')),
    menu: {
      label: '我的素材',
      icon: <PictureOutlined />,
    },
  },
  {
    key: 'forms',
    layout: 'main',
    path: '/forms/:artworkId',
    component: lazy(() => import('@/modules/forms/pages/FormDataList')),
    parentMenu: 'artworks', // 关联到“我的作品”菜单
  },
  {
    key: 'profile',
    layout: 'main',
    path: '/profile',
    component: lazy(() => import('@/modules/auth/pages/Profile')),
  },
  {
    key: 'not-found',
    layout: 'fullscreen',
    path: '*',
    component: lazy(() => import('@/shared/pages/NotFound')),
  },
];

export const defaultMainPath = '/artworks';

export const mainMenuPages = pages.filter((p) => p.layout === 'main' && p.menu);
export const mainLayoutPages = pages.filter((p) => p.layout === 'main');
export const fullscreenPages = pages.filter((p) => p.layout === 'fullscreen');
