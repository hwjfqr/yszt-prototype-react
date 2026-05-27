# 越声智投原型 - 团队协作指南

## 项目概述

| 项目 | 说明 |
|------|------|
| 名称 | 越声智投 (yszt) 原型 |
| 技术栈 | React 19 + Ant Design 6 + Vite 8 + React Router 7 |
| 线上地址 | https://yszt-prototype-react.vercel.app |
| 页面数 | 11 个功能页面 |

## 环境准备

1. 安装 **Node.js** (>= 18)
2. 安装 **Git**
3. 克隆仓库：
```bash
git clone git@github.com:hwjfqr/yszt-prototype-react.git
cd yszt-prototype-react
```

4. 安装依赖：
```bash
npm install
```

5. 启动开发服务器：
```bash
npm run dev
```

浏览器打开 `http://localhost:5173` 即可预览。

## 项目结构

```
yszt-prototype-react/
├── index.html                # 入口 HTML
├── package.json              # 依赖配置
├── vite.config.js            # Vite 构建配置
├── public/                   # 静态资源
└── src/
    ├── main.jsx              # 应用入口 (ConfigProvider + Router)
    ├── App.jsx               # 路由配置
    ├── App.css               # 全局样式 + CSS 变量
    ├── layouts/
    │   └── MainLayout.jsx    # 主布局 (侧边栏 + 顶栏 + 内容区)
    └── pages/
        ├── Dashboard.jsx         # 仪表盘
        ├── LiveRoomList.jsx      # 直播间管理
        ├── LiveSessionList.jsx   # 直播场次
        ├── ArticleList.jsx       # 图文资讯列表
        ├── ArticleEdit.jsx       # 资讯编辑器
        ├── MaterialCenter.jsx    # 素材中心
        ├── CourseList.jsx        # 课程管理
        ├── ReviewWorkbench.jsx   # 审核工作台
        ├── ReviewDetail.jsx      # 审核详情
        ├── ProductConfig.jsx     # 产品配置
        └── LeadManagement.jsx    # 线索管理
```

## 开发工作流

### 分支策略

```
main              ← 生产分支，保持稳定
├── dev           ← 开发分支
├── feature/xxx   ← 功能分支 (如: feature/live-room)
└── fix/xxx       ← 修复分支 (如: fix/dashboard-stats)
```

### 提交流程

```bash
# 1. 拉取最新代码
git checkout main
git pull

# 2. 创建功能分支
git checkout -b feature/your-feature

# 3. 开发并提交
git add .
git commit -m "feat: 功能描述"

# 4. 推送分支
git push origin feature/your-feature

# 5. 在 GitHub 上创建 Pull Request
```

### 提交信息规范

使用 `type: description` 格式：

| type | 说明 |
|------|------|
| feat | 新功能 |
| fix | 修复 Bug |
| style | 样式调整 |
| refactor | 代码重构 |

## 常用命令

```bash
npm run dev       # 启动开发服务器 (热更新)
npm run build     # 生产构建
npm run preview   # 预览生产构建
npm run lint      # 代码检查
```

## 部署

项目已部署到 Vercel。配置 Git 集成后，推送到 `main` 分支即可自动部署。

手动部署：
```bash
npm run build
npx vercel --prod
```

## 技术要点

- **UI 框架**: Ant Design 6，主题色 `#1a56db`
- **路由**: React Router v7，所有页面包裹在 MainLayout 中
- **布局**: 左侧固定侧边栏 (220px) + 顶部导航 (56px)
- **国际化**: antd ConfigProvider + zhCN 中文

## FAQ

**Q: npm install 报错？**
A: 确认 Node.js 版本 >= 18，尝试删除 `node_modules` 和 `package-lock.json` 后重新安装。

**Q: 如何添加新页面？**
A: 在 `src/pages/` 下创建组件 → 在 `App.jsx` 中添加路由 → 在 `MainLayout.jsx` 菜单中添加导航项。

**Q: 没有仓库权限？**
A: 联系项目管理员 (hwjfqr) 添加协作者。
