# PosterCraft

> 🎨 低代码可视化海报设计平台

一款面向营销场景的可视化设计工具，通过拖拽式编辑和表单组件，帮助非专业人员快速生成高质量的营销海报和交互页面。

---

## 📋 目录

- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [核心功能](#核心功能)
- [开发指南](#开发指南)

---

## ✨ 功能特性

### 🎨 核心编辑器
- ✅ **可视化画布编辑**：拖拽式操作，所见即所得
- ✅ **多元素支持**：图片、文字、形状、表单组件
- ✅ **图层管理**：完整的图层操作（排序、显隐、锁定）
- ✅ **属性面板**：实时编辑元素属性（位置、尺寸、样式）
- ✅ **操作历史**：撤销/重做功能

### 📝 表单组件
- ✅ **输入框**：文本、手机号、邮箱等类型
- ✅ **选择器**：单选、多选、下拉选择
- ✅ **数据源配置**：手动输入或接口动态加载
- ✅ **表单提交**：数据收集和 Webhook 推送

### 🎭 模板系统
- ✅ **模板广场**：浏览和使用公开模板
- ✅ **我的模板**：保存、编辑、发布个人模板
- ✅ **模板复制**：快速复制模板进行二次创作

### 🖼️ 素材管理
- ✅ **素材上传**：支持图片上传（Mock 实现）
- ✅ **素材库**：云端存储，跨设备同步
- ✅ **素材分类**：按文件夹组织

### 📊 作品管理
- ✅ **作品列表**：管理所有创建的作品
- ✅ **上线/下线**：控制作品发布状态
- ✅ **作品复制**：快速创建作品副本
- ✅ **表单数据**：查看和导出表单提交记录

### 🔐 用户系统
- ✅ **用户认证**：注册、登录、JWT 鉴权
- ✅ **个人中心**：用户信息管理
- ✅ **权限控制**：作品和模板的访问控制

---

## 🛠️ 技术栈

### 前端
- **框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **状态管理**: Zustand
- **UI 组件**: Ant Design 5
- **路由**: React Router 7
- **HTTP 请求**: Axios
- **Hooks 工具**: ahooks

### 后端
- **框架**: NestJS 10
- **ORM**: Prisma 5
- **数据库**: PostgreSQL
- **认证**: JWT + Passport
- **文件上传**: Multer (Mock 实现)

### 开发工具
- **包管理**: npm
- **代码规范**: TypeScript ESLint
- **容器化**: Docker Compose

---

## 🚀 快速开始

### 环境要求
- Node.js: **20.x** (推荐 20.18.1)
- PostgreSQL: 14+
- npm: 9+

### 1. 克隆项目
```bash
git clone <repository-url>
cd PosterCraft_demo
```

### 2. 安装依赖

#### 后端
```bash
cd postercraft-server
npm install
```

#### 前端
```bash
cd postercraft-web
npm install
```

### 3. 配置环境变量

#### 后端 (`.env`)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/postercraft"
JWT_SECRET="your-secret-key"
```

#### 前端 (根目录 `.env`)
```env
VITE_API_BASE_URL=http://localhost:3000
```

### 4. 初始化数据库
```bash
cd postercraft-server
npx prisma generate
npx prisma db push
```

### 5. 启动服务

#### 启动数据库 (Docker)
```bash
docker-compose up -d
```

#### 启动后端
```bash
cd postercraft-server
npm run start:dev
```
后端运行在: http://localhost:3000/api

#### 启动前端
```bash
cd postercraft-web
npm run dev
```
前端运行在: http://localhost:5173

### 6. 访问应用
打开浏览器访问: http://localhost:5173

默认测试账号：
- 邮箱: test@example.com
- 密码: 123456

---

## 📁 项目结构

```
PosterCraft_demo/
├── postercraft-web/           # 前端项目
│   ├── src/
│   │   ├── modules/           # 功能模块
│   │   │   ├── auth/          # 用户认证
│   │   │   ├── editor/        # 核心编辑器
│   │   │   ├── templates/     # 模板管理
│   │   │   ├── artworks/      # 作品管理
│   │   │   └── assets/        # 素材管理
│   │   ├── shared/            # 共享资源
│   │   │   ├── api/           # API 接口
│   │   │   ├── components/    # 通用组件
│   │   │   ├── hooks/         # 自定义 Hooks
│   │   │   └── types/         # 类型定义
│   │   └── App.tsx            # 应用入口
│   └── vite.config.ts         # Vite 配置
├── postercraft-server/        # 后端项目
│   ├── src/
│   │   ├── modules/           # 功能模块
│   │   │   ├── auth/          # 认证模块
│   │   │   ├── templates/     # 模板模块
│   │   │   ├── artworks/      # 作品模块
│   │   │   ├── assets/        # 素材模块
│   │   │   ├── forms/         # 表单模块
│   │   │   └── webhooks/      # Webhook 模块
│   │   ├── shared/            # 共享资源
│   │   └── main.ts            # 应用入口
│   ├── prisma/
│   │   └── schema.prisma      # 数据库模型
│   └── nest-cli.json          # NestJS 配置
├── docker-compose.yml         # Docker 配置
└── README.md                  # 项目文档
```

---

## 🎯 核心功能

### 编辑器功能

#### 元素类型
- **图片元素**: 支持上传、缩放、旋转、透明度调整
- **文字元素**: 字体、大小、颜色、对齐、行高
- **表单元素**: 输入框、选择器、提交按钮
- **背景设置**: 纯色背景、图片背景

#### 操作能力
- **画布操作**: 缩放、拖拽、网格、标尺
- **元素操作**: 拖拽、缩放、旋转、复制、删除
- **图层管理**: 上移、下移、置顶、置底、显隐、锁定
- **快捷键**: Ctrl+Z 撤销、Ctrl+Shift+Z 重做、Ctrl+S 保存

#### 保存和导出
- **保存作品**: 草稿状态保存，支持上线/下线
- **保存为模板**: 保存为可复用模板
- **导出图片**: PNG/JPG 格式导出（计划中）

### 模板系统

#### 模板广场
- 浏览公开模板
- 按分类筛选
- 一键使用模板

#### 我的模板
- 创建和编辑模板
- 发布到模板广场
- 取消发布
- 复制模板

### 作品管理

#### 我的作品
- 查看作品列表
- 编辑作品
- 上线/下线作品
- 复制作品
- 删除作品

#### 表单数据
- 查看提交记录
- 批量删除记录
- 配置 Webhook 推送

### 素材管理

#### 素材上传
- 支持拖拽上传
- 文件类型验证
- Mock 图片返回（开发阶段）

#### 素材库
- 查看素材列表
- 删除素材
- 分页加载

---

## 💻 开发指南

### 前端开发

#### 启动开发服务器
```bash
cd postercraft-web
npm run dev
```

#### 构建生产版本
```bash
npm run build
```

#### 预览生产构建
```bash
npm run preview
```

#### 代码检查
```bash
npm run lint
```

### 后端开发

#### 启动开发服务器
```bash
cd postercraft-server
npm run start:dev
```

#### 构建项目
```bash
npm run build
```

#### 生成 Prisma Client
```bash
npx prisma generate
```

#### 同步数据库模型
```bash
npx prisma db push
```

#### 查看数据库
```bash
npx prisma studio
```

### 数据库模型

#### 核心表
- **users**: 用户信息
- **templates**: 模板数据
- **artworks**: 作品数据
- **assets**: 素材文件
- **form_submissions**: 表单提交记录
- **webhooks**: Webhook 配置

---

## 🔌 API 接口

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息

### 模板接口
- `GET /api/templates` - 获取模板广场列表
- `GET /api/templates/my` - 获取我的模板列表
- `POST /api/templates` - 创建模板
- `PATCH /api/templates/:id` - 更新模板
- `DELETE /api/templates/:id` - 删除模板
- `POST /api/templates/:id/duplicate` - 复制模板
- `POST /api/templates/:id/use` - 使用模板

### 作品接口
- `GET /api/artworks/my` - 获取我的作品列表
- `GET /api/artworks/:id` - 获取作品详情
- `POST /api/artworks` - 创建作品
- `POST /api/artworks/:id` - 更新作品
- `DELETE /api/artworks/:id` - 删除作品
- `POST /api/artworks/:id/duplicate` - 复制作品
- `POST /api/artworks/:id/publish` - 上线作品
- `DELETE /api/artworks/:id/publish` - 下线作品

### 素材接口
- `GET /api/assets/my` - 获取我的素材列表
- `POST /api/assets` - 上传素材 (Mock)
- `DELETE /api/assets/:id` - 删除素材

### 表单接口
- `POST /api/forms/submit/:code` - 提交表单
- `GET /api/forms/artworks/:id/submissions` - 获取表单提交列表
- `DELETE /api/forms/submissions/:id` - 删除提交记录
- `POST /api/forms/submissions/batch-delete` - 批量删除记录

### Webhook 接口
- `POST /api/webhooks/artworks/:artworkId` - 创建 Webhook
- `GET /api/webhooks/artworks/:artworkId` - 获取 Webhook
- `PUT /api/webhooks/artworks/:artworkId` - 更新 Webhook
- `DELETE /api/webhooks/artworks/:artworkId` - 删除 Webhook

---

## 📌 注意事项

### 当前 Mock 功能
1. **文件上传**: 上传功能返回随机 Mock 图片 URL（Unsplash）
2. **图片导出**: 暂未实现真实导出功能
3. **AI 生成**: AI 模块已预留但未连接真实 AI 服务

### 已知限制
1. **Node.js 版本**: 必须使用 20.x，其他版本可能导致依赖问题
2. **端口占用**: 确保 3000 (后端) 和 5173 (前端) 端口未被占用
3. **数据库**: PostgreSQL 需要手动启动或使用 Docker

### 开发建议
1. **状态清理**: 编辑器离开时会自动清空 Zustand store
2. **二次确认**: 所有高危操作（删除、上线等）都有二次确认
3. **BigInt 处理**: 素材的 fileSize 已转换为 Number 避免序列化问题

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发流程
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

---

## 📄 许可证

[MIT License](LICENSE)

---

## 📧 联系方式

如有问题或建议，请通过以下方式联系：
- Issue: [GitHub Issues](https://github.com/your-repo/issues)
- Email: contact@postercraft.com

---

**最后更新**: 2026-01-19  
**版本**: 1.0.0-beta
