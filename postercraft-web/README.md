
## PosterCraft Web

一个用于快速制作「落地页 / 海报 / H5 表单」的前端可视化编辑器 Demo 项目，基于 React + Vite + Ant Design 实现，使用本地 `localStorage` 与部分 mock 数据模拟后端服务。

> 当前项目更偏向「演示与原型」，方便你在此基础上改造成自己的业务系统。

---

## 功能概览

- 画布编辑器（/editor）
  - 拖拽式图层管理（文本、图片、按钮、表单组件等）
  - 画布尺寸预设与自定义（手机海报等）
  - 缩放、撤销 / 重做、导出 JSON 等基础能力
- 作品管理（/artworks）
  - 使用本地存储保存「作品」数据
  - 查看 / 编辑 / 删除作品
  - 查看发布历史、表单提交数据（/forms/:artworkId）
- 模板广场 & 我的模板（/templates, /templates/my）
  - 模板列表展示、搜索与分类
  - 一键使用模板进入编辑器
  - 使用 mockService 模拟模板的分页列表
- 素材管理（/assets）
  - 素材上传（前端模拟）
  - 图片网格展示 + 分页
- 表单预览与发布
  - 预览页面（/preview）与移动端预览（/m）
  - 发布页（/p/:publishUrl）用于模拟对外访问
- 账号与个人中心
  - 登录 / 注册页面（仅前端模拟流程）
  - 个人资料页（/profile）

---

## 技术栈

- 构建工具：Vite
- 前端框架：React 19 + TypeScript
- UI 组件库：Ant Design 6
- 状态管理：Zustand（画布编辑器、认证等）
- 辅助库：
  - `ahooks`：请求与分页封装（自定义 `usePagination` 基于 `ahooks` 扩展）
  - `react-router-dom`：路由与多布局（主布局 / 全屏布局）
  - `react-konva` / `konva`：画布渲染

---

## 目录结构（简要）

项目根目录：`postercraft-web/`

- `src/app/routes`：路由配置（主布局 / 全屏布局、菜单、路径）
- `src/modules`
  - `auth`：登录 / 注册 / 个人资料
  - `artworks`：我的作品列表页
  - `artwork`：作品详情查看页
  - `assets`：我的素材
  - `editor`：画布编辑器主模块（画布、侧边栏、工具栏等）
  - `templates`：模板广场 + 我的模板
  - `preview`：预览渲染与移动端预览
  - `publish`：对外访问的已发布页面
  - `forms`：表单提交数据列表
- `src/shared`
  - `api`：基础请求封装、mockService
  - `components`：通用组件（布局、错误边界、空状态包装等）
  - `hooks`：自定义 Hook（分页、发布页获取、视口适配等）
  - `services`：围绕 localStorage 的业务服务（作品 / 模板 / 发布等）
  - `types`： TypeScript 类型定义
  - `constants`：常量配置

---

## 本地启动

### 环境要求

- Node.js 18+（建议）
- npm 或 pnpm / yarn（项目当前使用 npm lock）

### 安装依赖

```bash
cd postercraft-web
npm install
```

### 启动开发环境

```bash
npm run dev
```

默认使用 Vite 开发服务器，可在浏览器访问输出的本地地址（例如 `http://localhost:5173`）。

### 代码检查

```bash
npm run lint
```

---

## 关键实现说明

- 分页 Hook：[`usePagination`](src/shared/hooks/usePagination.ts)
  - 基于 `ahooks` 的 `usePagination` 进行二次封装
  - 标准化分页数据结构：`data`, `total`, `current`, `pageSize`, `loading`, `error`
  - 暴露 `run`（重置到第一页并合并查询参数）、`refresh` / `refreshAsync`
  - 已在「我的作品 / 我的模板 / 我的素材 / 模板广场」等页面复用
- 数据模拟：
  - [`mockService`](src/shared/api/mockService.ts) 中封装模板、素材等列表的 mock 接口
  - 部分业务（作品、发布记录）使用 `src/shared/services` 下的 `localStorage` 封装服务

---

## 后续可扩展方向

- 接入真实后端 API（替换当前的 mockService 与 localStorage 逻辑）
- 增强权限与登录状态管理
- 丰富画布元素类型（例如轮播、图表等）
- 增加自动化测试（单元测试 / 端到端测试）
