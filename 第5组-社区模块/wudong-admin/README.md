# 舞动社区系统

## 项目简介
本项目是一套基于前后端分离架构的游记社区管理系统，包含后端服务与 PC 管理后台两部分，实现了话题管理、游记发布审核、评论互动、点赞关注等核心社区功能，满足内容社区的业务运营与管理需求。

## 技术栈
### 后端
- 核心框架：Midway.js v3（Node.js 企业级 Web 框架）
- 数据库：MySQL 8.0 + TypeORM
- 接口规范：RESTful 风格，统一响应格式

### 前端管理后台
- 构建工具：Vite
- 核心框架：Vue 3
- UI 组件库：Element Plus
- 路由管理：Vue Router 4
- 网络请求：Axios

## 目录结构

wudong-homework/
├── wudong-backend/ # 后端服务项目
│ ├── src/
│ │ ├── config/ # 数据库与全局配置
│ │ ├── controller/ # 接口控制层
│ │ ├── service/ # 业务逻辑层
│ │ ├── entity/ # 数据库实体类
│ │ └── common/ # 公共工具与响应封装
│ ├── sql/
│ │ └── init.sql # 数据库建表脚本
│ └── package.json
└── wudong-admin/ # PC 管理后台项目
├── src/
│ ├── layout/ # 后台主布局组件
│ ├── views/ # 业务页面
│ ├── router/ # 路由配置
│ ├── api/ # 接口统一封装
│ └── utils/ # 请求工具
└── package.json


## 环境要求
- Node.js >= 16.0.0
- MySQL >= 5.7 / 8.0
- npm 包管理工具

## 部署运行步骤
### 1. 数据库初始化
1.  新建 MySQL 数据库，命名为 `wudong_community`，字符集选择 `utf8mb4`
2.  执行 `wudong-backend/sql/init.sql` 脚本，完成 5 张业务表创建
3.  （可选）执行测试数据脚本，导入演示数据

### 2. 后端服务启动
1.  进入后端目录：`cd wudong-backend`
2.  安装依赖：`npm install`
3.  修改 `src/config/dataSource.ts` 中的数据库连接信息（用户名、密码）
4.  启动开发服务：`npm run dev`
5.  服务运行地址：`http://127.0.0.1:3000`

### 3. 管理后台启动
1.  进入前端目录：`cd wudong-admin`
2.  安装依赖：`npm install`
3.  启动开发服务：`npm run dev`
4.  后台访问地址：`http://localhost:5173`

## 功能模块说明
### 管理后台
- **数据概览**：统计游记总数、待审核数量、话题总数核心指标
- **游记管理**：条件查询、详情查看、审核通过/驳回、删除操作
- **话题管理**：话题新增、编辑、排序设置、删除
- **评论管理**：按游记 ID 查询评论、删除违规内容

### 后端核心接口
- 游记模块：列表分页、详情、新增、审核、删除
- 话题模块：列表分页、详情、新增、编辑、删除
- 评论模块：按游记查询、新增、删除
- 互动模块：游记点赞/取消、用户关注/取消关注