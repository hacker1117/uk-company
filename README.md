# Henry Technology Limited - 企业官网

Henry Technology Limited 的官方网站，展示 AI 企业咨询服务和 SaaS 产品。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **UI 组件**: shadcn/ui
- **图标**: Lucide React
- **国际化**: 自定义 i18n 实现 (支持中英文)

## 功能特性

- 响应式设计 (移动端 & 桌面端)
- 中英文切换
- 5 个主要页面:
  - 首页 (Hero Banner、业务介绍、信任背书)
  - 解决方案 (AI 咨询服务)
  - 产品中心 (SaaS 工具展示)
  - 关于我们 (公司愿景、团队、价值观)
  - 联系我们 (联系表单)

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

## 项目结构

```
.
├── app/                    # Next.js App Router 页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── solutions/         # 解决方案页面
│   ├── products/          # 产品中心页面
│   ├── about/             # 关于我们页面
│   └── contact/           # 联系我们页面
├── components/            # React 组件
│   ├── ui/               # UI 组件 (Button 等)
│   ├── Header.tsx        # 头部导航
│   ├── Footer.tsx        # 页脚
│   └── LanguageSwitcher.tsx  # 语言切换器
├── lib/                   # 工具函数和库
│   ├── i18n/             # 国际化配置
│   └── utils.ts          # 工具函数
└── public/               # 静态资源

```

## 配置说明

### 修改语言翻译

编辑 `lib/i18n/translations.ts` 文件来修改或添加翻译内容。

### 自定义主题颜色

编辑 `app/globals.css` 文件中的 CSS 变量来自定义主题颜色。

## License

Copyright © 2025 Henry Technology Limited. All rights reserved.
