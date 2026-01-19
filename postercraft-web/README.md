# PosterCraft Web

> 🎨 基于 React 的可视化海报设计平台前端

一款用于快速制作「营销海报 / 交互页面 / H5 表单」的前端可视化编辑器，支持拖拽式设计、表单组件、实时预览等功能。

---

## 📋 功能概览

### 🎨 核心编辑器
- **画布编辑**：拖拽式可视化编辑，所见即所得
- **多元素支持**：图片、文字、表单组件（输入框、选择器、提交按钮）
- **图层管理**：完整的图层操作（排序、显隐、锁定、重命名）
- **属性面板**：实时编辑元素属性（位置、尺寸、样式）
- **操作历史**：撤销/重做、快捷键支持
- **画布工具**：缩放、网格、标尺、辅助线
- **调试面板**：查看画布 JSON 数据

### 📝 表单功能
- **表单组件**：输入框、单选、多选、下拉选择
- **数据源配置**：支持手动输入和接口动态加载
- **数据收集**：表单提交记录查看和导出
- **Webhook 推送**：自动推送到第三方服务

### 🎭 模板系统
- **模板广场**：浏览和使用公开模板
- **我的模板**：创建、编辑、发布个人模板
- **模板复制**：快速复制模板进行二次创作
- **分类筛选**：按场景分类查找模板

### 🖼️ 素材管理
- **素材上传**：支持图片上传（当前 Mock 实现）
- **素材库**：云端存储，跨设备同步
- **素材预览**：网格展示 + 分页加载

### 📊 作品管理
- **作品列表**：管理所有创建的作品
- **上线/下线**：控制作品发布状态
- **作品复制**：快速创建作品副本
- **发布历史**：查看多版本发布记录
- **表单数据**：查看和管理表单提交

### 👤 用户系统
- **用户认证**：注册、登录
- **个人中心**：个人信息管理、密码修改
- **权限控制**：作品和模板的访问控制

---

## 🛠️ 技术栈

- **构建工具**: Vite 6
- **前端框架**: React 19 + TypeScript
- **UI 组件库**: Ant Design 5
- **路由**: React Router 7
- **状态管理**: Zustand
- **HTTP 请求**: Axios
- **Hooks 工具**: ahooks
- **画布渲染**: React Konva + Konva.js
- **样式**: CSS Modules + SCSS

---

## 📁 项目结构

```
postercraft-web/
├── src/
│   ├── app/
│   │   └── routes/           # 路由配置
│   │       ├── index.tsx     # 路由入口
│   │       └── routeConfig.tsx # 路由表
│   ├── modules/
│   │   ├── auth/             # 认证模块
│   │   │   ├── pages/        # 登录、注册、个人中心
│   │   │   ├── components/   # 认证相关组件
│   │   │   └── store/        # 认证状态管理
│   │   ├── editor/           # 编辑器模块
│   │   │   ├── pages/        # 编辑器页面
│   │   │   ├── components/   # 工具栏、画布、侧边栏等
│   │   │   ├── elements/     # 元素类型（图片、文字、表单）
│   │   │   ├── hooks/        # 编辑器 Hooks
│   │   │   └── store/        # 编辑器状态管理
│   │   ├── artworks/         # 作品管理模块
│   │   │   ├── pages/        # 作品列表
│   │   │   └── components/   # 发布历史弹窗
│   │   ├── artwork/          # 作品详情模块
│   │   │   └── pages/        # 作品查看页
│   │   ├── templates/        # 模板模块
│   │   │   └── pages/        # 模板广场、我的模板
│   │   ├── assets/           # 素材模块
│   │   │   └── pages/        # 素材列表
│   │   ├── forms/            # 表单数据模块
│   │   │   └── pages/        # 表单提交列表
│   │   ├── preview/          # 预览模块
│   │   │   ├── pages/        # 预览页面
│   │   │   ├── components/   # 预览渲染器
│   │   │   └── elements/     # 预览元素
│   │   └── publish/          # 发布页模块
│   │       └── pages/        # 公开访问页面
│   ├── shared/               # 共享资源
│   │   ├── api/              # API 接口
│   │   ├── components/       # 通用组件
│   │   ├── hooks/            # 通用 Hooks
│   │   ├── services/         # 业务服务
│   │   ├── types/            # 类型定义
│   │   ├── constants/        # 常量配置
│   │   └── utils/            # 工具函数
│   ├── App.tsx               # 应用入口
│   └── main.tsx              # 主入口
└── vite.config.ts            # Vite 配置
```

---

## 🚀 快速开始

### 环境要求

- **Node.js**: 20.x（推荐 20.18.1）
- **npm**: 9+

### 1. 安装依赖

```bash
cd postercraft-web
npm install
```

### 2. 配置环境变量

在项目根目录创建 `.env` 文件：

```env
# API 基础地址
VITE_API_BASE_URL=http://localhost:3000
```

### 3. 启动开发服务器

```bash
npm run dev
```

默认运行在: **http://localhost:5173**

### 4. 构建生产版本

```bash
npm run build
```

### 5. 预览生产构建

```bash
npm run preview
```

---

## 🎯 核心功能说明

### 编辑器 Zustand Store

编辑器使用 Zustand 管理状态，核心数据结构：

```typescript
interface EditorState {
  // 画布配置
  canvasConfig: {
    width: number;
    height: number;
    backgroundColor: string;
  };
  
  // 元素列表
  elements: CanvasElement[];
  
  // 选中的元素
  selectedElementIds: string[];
  
  // 操作历史
  history: {
    past: CanvasElement[][];
    future: CanvasElement[][];
  };
  
  // 画布视图
  zoom: number;
  showGrid: boolean;
  showRuler: boolean;
}
```

### 元素类型

支持的画布元素类型：

- **image**: 图片元素
- **text**: 文字元素
- **form-input**: 输入框
- **form-radio**: 单选框
- **form-select**: 下拉选择
- **submit-button**: 提交按钮
- **link-button**: 跳转按钮

### 表单数据源

表单组件支持两种数据源模式：

1. **手动输入** (`dataSourceType: 'manual'`)
   - 直接在属性面板输入选项
   
2. **接口加载** (`dataSourceType: 'api'`)
   - 配置接口 URL
   - 支持 GET/POST 方法
   - 自动加载和解析数据

### 自定义 Hooks

#### usePagination

基于 `ahooks` 的分页 Hook 封装：

```typescript
const {
  data,        // 数据列表
  total,       // 总数
  current,     // 当前页
  pageSize,    // 每页大小
  loading,     // 加载状态
  error,       // 错误信息
  run,         // 重新加载
  refresh,     // 刷新当前页
  refreshAsync // 异步刷新
} = usePagination(fetchFunction, {
  defaultCurrent: 1,
  defaultPageSize: 12
});
```

---

## 🔌 API 集成

### 请求封装

使用 Axios 封装了统一的请求处理：

```typescript
// src/shared/api/request.ts
import { request } from '@/shared/api/request';

// GET 请求
const data = await request.get('/api/artworks/my');

// POST 请求
const result = await request.post('/api/artworks', { title: '新作品' });
```

### API 接口

所有 API 接口定义在 `src/shared/api/` 目录下：

- `auth.ts`: 认证接口
- `artwork.ts`: 作品接口
- `templates.ts`: 模板接口
- `asset.ts`: 素材接口
- `forms.ts`: 表单接口
- `publish.ts`: 发布接口
- `upload.ts`: 上传接口

---

## 🎨 样式规范

### CSS Modules

组件样式使用 CSS Modules：

```tsx
import styles from './Component.module.scss';

export const Component = () => {
  return <div className={styles.container}>...</div>;
};
```

### 主题变量

Ant Design 主题变量定义在 `App.tsx` 中：

```typescript
const theme = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 4,
  },
};
```

---

## 📱 路由配置

### 路由结构

```typescript
// 主布局路由
{
  path: '/',
  element: <MainLayout />,
  children: [
    { path: 'artworks', element: <MyArtworks /> },
    { path: 'templates', element: <TemplateGallery /> },
    { path: 'templates/my', element: <MyTemplates /> },
    { path: 'assets', element: <MyAssets /> },
    { path: 'profile', element: <Profile /> },
  ]
}

// 全屏路由
{
  path: '/editor',
  element: <Editor />
}

// 公开路由
{
  path: '/p/:publishCode',
  element: <PublishedPage />
}
```

---

## 🐛 开发指南

### 代码检查

```bash
npm run lint
```

### 添加新元素类型

1. 在 `src/modules/editor/elements/` 创建新元素目录
2. 创建 `PropertyPanel.tsx`（属性面板）和 `Renderer.tsx`（渲染器）
3. 在 `registry.ts` 注册新元素类型
4. 在预览模块 `src/modules/preview/elements/` 添加对应的预览组件

### 状态管理

编辑器状态在离开页面时会自动清空：

```typescript
// Editor.tsx
useEffect(() => {
  return () => {
    resetCanvas(); // 清空 Zustand store
  };
}, []);
```

### 调试技巧

1. **查看画布数据**：点击编辑器右下角的「调试面板」按钮
2. **Zustand DevTools**：安装 Redux DevTools 浏览器插件
3. **网络请求**：检查浏览器开发者工具的 Network 面板

---

## 📌 注意事项

### 已知限制

1. **Node.js 版本**: 必须使用 20.x，其他版本可能导致 Rollup 依赖问题
2. **端口占用**: 确保 5173 端口未被占用，或修改 `vite.config.ts`
3. **后端依赖**: 需要先启动后端服务 (postercraft-server)

### 开发建议

1. **二次确认**: 所有高危操作（删除、上线等）都有二次确认弹窗
2. **分页复用**: 使用 `usePagination` Hook 实现分页功能
3. **表单数据源**: 表单组件优先使用手动输入，接口模式需配置完整 URL

### Mock 功能

当前 Mock 的功能：
- 文件上传返回随机图片 URL（Unsplash）
- 部分素材数据使用本地 Mock

---

## 🔗 相关链接

- [React 文档](https://react.dev)
- [Vite 文档](https://vitejs.dev)
- [Ant Design 文档](https://ant.design)
- [Zustand 文档](https://zustand-demo.pmnd.rs)
- [React Konva 文档](https://konvajs.org/docs/react/)

---

## 📄 许可证

[MIT License](../LICENSE)

---

**最后更新**: 2026-01-19
