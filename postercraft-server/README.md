# PosterCraft Server

> 🚀 基于 NestJS 的可视化设计平台后端服务

PosterCraft 后端服务，提供用户认证、作品管理、模板系统、素材上传、表单数据收集等完整的 API 接口。

---

## 📋 功能模块

### 🔐 用户认证 (Auth)
- JWT 认证机制
- 用户注册、登录
- 个人信息管理
- 密码修改

### 🎨 作品管理 (Artworks)
- 创建、编辑、删除作品
- 作品列表查询（分页）
- 作品复制
- 作品上线/下线
- 画布数据存储（JSON）

### 📚 模板系统 (Templates)
- 模板创建与编辑
- 模板广场（公开模板）
- 我的模板管理
- 模板发布/取消发布
- 模板复制
- 模板使用记录

### 🖼️ 素材管理 (Assets)
- 素材上传（当前 Mock 实现）
- 素材列表查询
- 素材删除
- 文件大小和类型管理

### 📝 表单数据 (Forms)
- 表单提交数据收集
- 提交记录查询
- 批量删除记录
- 作品表单数据统计

### 🔔 Webhook
- Webhook 配置管理
- 表单提交自动推送
- 支持自定义推送地址

### 📤 发布管理 (Publish)
- 作品发布历史记录
- 多版本管理
- 发布码生成

### 📤 文件上传 (Upload)
- 通用文件上传接口
- Mock 图片返回（开发阶段）

---

## 🛠️ 技术栈

- **框架**: NestJS 10
- **语言**: TypeScript 5
- **数据库**: PostgreSQL 14+
- **ORM**: Prisma 5
- **认证**: JWT + Passport
- **文件上传**: Multer
- **API 文档**: RESTful API

---

## 📁 项目结构

```
postercraft-server/
├── prisma/
│   ├── schema.prisma        # 数据库模型定义
│   └── migrations/          # 数据库迁移记录
├── src/
│   ├── modules/
│   │   ├── auth/            # 认证模块
│   │   ├── artworks/        # 作品模块
│   │   ├── templates/       # 模板模块
│   │   ├── assets/          # 素材模块
│   │   ├── forms/           # 表单模块
│   │   ├── webhook/         # Webhook 模块
│   │   ├── publish/         # 发布模块
│   │   ├── upload/          # 上传模块
│   │   └── users/           # 用户模块
│   ├── shared/
│   │   ├── decorators/      # 自定义装饰器
│   │   ├── guards/          # 守卫
│   │   ├── interceptors/    # 拦截器
│   │   └── prisma.service.ts # Prisma 服务
│   ├── config/              # 配置文件
│   └── main.ts              # 应用入口
└── test/                    # 测试文件
```

---

## 🚀 快速开始

### 环境要求

- **Node.js**: 20.x（推荐 20.18.1）
- **PostgreSQL**: 14+
- **npm**: 9+

### 1. 安装依赖

```bash
cd postercraft-server
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并配置：

```env
# 数据库连接
DATABASE_URL="postgresql://user:password@localhost:5432/postercraft"

# JWT 密钥
JWT_SECRET="your-secret-key-change-in-production"

# 服务端口（可选，默认 3000）
PORT=3000
```

### 3. 初始化数据库

```bash
# 生成 Prisma Client
npx prisma generate

# 同步数据库模型（开发环境）
npx prisma db push

# 或运行迁移（生产环境）
npx prisma migrate deploy
```

### 4. 启动服务

```bash
# 开发模式（热重载）
npm run start:dev

# 生产模式
npm run build
npm run start:prod
```

服务将运行在: **http://localhost:3000/api**

---

## 🔌 API 接口

### 认证接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| POST | `/api/auth/register` | 用户注册 | ❌ |
| POST | `/api/auth/login` | 用户登录 | ❌ |
| GET | `/api/auth/me` | 获取当前用户信息 | ✅ |
| PATCH | `/api/auth/profile` | 更新个人信息 | ✅ |
| POST | `/api/auth/change-password` | 修改密码 | ✅ |

### 作品接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| GET | `/api/artworks/my` | 获取我的作品列表 | ✅ |
| GET | `/api/artworks/:id` | 获取作品详情 | ✅ |
| POST | `/api/artworks` | 创建作品 | ✅ |
| POST | `/api/artworks/:id` | 更新作品 | ✅ |
| DELETE | `/api/artworks/:id` | 删除作品 | ✅ |
| POST | `/api/artworks/:id/duplicate` | 复制作品 | ✅ |
| POST | `/api/artworks/:id/publish` | 上线作品 | ✅ |
| DELETE | `/api/artworks/:id/publish` | 下线作品 | ✅ |

### 模板接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| GET | `/api/templates` | 获取模板广场列表 | 🔓 |
| GET | `/api/templates/my` | 获取我的模板列表 | ✅ |
| GET | `/api/templates/:id` | 获取模板详情 | 🔓 |
| POST | `/api/templates` | 创建模板 | ✅ |
| PATCH | `/api/templates/:id` | 更新模板 | ✅ |
| DELETE | `/api/templates/:id` | 删除模板 | ✅ |
| POST | `/api/templates/:id/duplicate` | 复制模板 | ✅ |
| POST | `/api/templates/:id/publish` | 发布到模板广场 | ✅ |
| DELETE | `/api/templates/:id/publish` | 取消发布 | ✅ |
| POST | `/api/templates/:id/use` | 使用模板（记录） | ✅ |

### 素材接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| GET | `/api/assets/my` | 获取我的素材列表 | ✅ |
| POST | `/api/assets` | 上传素材 | ✅ |
| DELETE | `/api/assets/:id` | 删除素材 | ✅ |

### 表单接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| POST | `/api/forms/submit/:code` | 提交表单 | ❌ |
| GET | `/api/forms/artworks/:id/submissions` | 获取表单提交列表 | ✅ |
| DELETE | `/api/forms/submissions/:id` | 删除提交记录 | ✅ |
| POST | `/api/forms/submissions/batch-delete` | 批量删除记录 | ✅ |

### Webhook 接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| POST | `/api/webhooks/artworks/:artworkId` | 创建 Webhook | ✅ |
| GET | `/api/webhooks/artworks/:artworkId` | 获取 Webhook | ✅ |
| PUT | `/api/webhooks/artworks/:artworkId` | 更新 Webhook | ✅ |
| DELETE | `/api/webhooks/artworks/:artworkId` | 删除 Webhook | ✅ |

### 发布接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| GET | `/api/publish/:publishCode` | 获取发布页面数据 | ❌ |
| GET | `/api/publish/artworks/:id/history` | 获取发布历史 | ✅ |

### 上传接口

| 方法 | 路径 | 说明 | 鉴权 |
|------|------|------|------|
| POST | `/api/upload` | 通用文件上传（Mock） | ✅ |

---

## 💾 数据库模型

### 核心表结构

- **User**: 用户信息
- **Artwork**: 作品数据
- **Template**: 模板数据
- **Asset**: 素材文件
- **FormSubmission**: 表单提交记录
- **Webhook**: Webhook 配置
- **PublishRecord**: 发布历史记录

详细模型定义见 [`prisma/schema.prisma`](./prisma/schema.prisma)

---

## 🛠️ 开发工具

### 查看数据库

```bash
# 启动 Prisma Studio
npx prisma studio
```

在浏览器访问 http://localhost:5555 查看和编辑数据库数据。

### 生成 Prisma Client

```bash
npx prisma generate
```

### 创建数据库迁移

```bash
npx prisma migrate dev --name migration_name
```

### 重置数据库

```bash
npx prisma migrate reset
```

### 代码格式化

```bash
npm run format
```

### 运行测试

```bash
# 单元测试
npm run test

# e2e 测试
npm run test:e2e

# 测试覆盖率
npm run test:cov
```

---

## 📌 注意事项

### Mock 功能

1. **文件上传**: 当前返回 Mock 图片 URL（Unsplash），未实现真实文件存储
2. **素材管理**: fileSize 字段已从 BigInt 转换为 Number 避免序列化问题

### 已知限制

1. **Node.js 版本**: 必须使用 20.x，建议 20.18.1
2. **端口占用**: 确保 3000 端口未被占用，或修改 `.env` 中的 `PORT`
3. **数据库连接**: 需要先启动 PostgreSQL 服务

### 开发建议

1. **环境隔离**: 开发、测试、生产使用不同的数据库
2. **JWT 密钥**: 生产环境务必修改 JWT_SECRET
3. **CORS 配置**: 根据前端域名配置 CORS 策略（main.ts）

---

## 🐳 Docker 部署

项目根目录提供了 `docker-compose.yml`，可快速启动 PostgreSQL：

```bash
# 在项目根目录执行
cd ..
docker-compose up -d
```

PostgreSQL 将运行在 `localhost:5432`

---

## 📚 相关资源

- [NestJS 文档](https://docs.nestjs.com)
- [Prisma 文档](https://www.prisma.io/docs)
- [PostgreSQL 文档](https://www.postgresql.org/docs/)

---

## 📄 许可证

[MIT License](../LICENSE)

---

**最后更新**: 2026-01-19
