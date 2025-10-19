# Template-Vue3

基于 Vue 3 和 Vite 的前端模板，为开发者提供快速启动现代 Web 应用开发的基础环境。

<!-- automd:badges -->

[![npm version](https://img.shields.io/npm/v/template-vue3)](https://npmjs.com/package/template-vue3)
[![npm downloads](https://img.shields.io/npm/dm/template-vue3)](https://npm.chart.dev/template-vue3)

<!-- /automd -->

## 技术栈

- [Vue 3](https://v3.vuejs.org/) - 渐进式 JavaScript 框架
- [Vite](https://vitejs.dev/) - 极速的构建工具
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，提供类型安全
- [Pinia](https://pinia.vuejs.org/) - Vue 的状态管理库
- [Vue Router](https://router.vuejs.org/) - Vue.js 的官方路由
- [UnoCSS](https://unocss.dev/) - 即时按需的原子 CSS 引擎
- [VueUse](https://vueuse.org/) - Vue Composition API 的实用工具集
- [Alova](https://alova.js.org/) - 轻量级的请求策略库
- [Vue I18n](https://kazupon.github.io/vue-i18n/) - Vue.js 的国际化插件

## 功能特性

- ⚡️ 基于 Vite 构建，提供极快的开发启动和热更新体验
- 🦾 完整的 TypeScript 支持，提供类型安全和更好的开发体验
- 🧩 组件化开发模式，支持可复用组件
- 🌍 内置国际化支持
- 🎨 UnoCSS 原子化 CSS，提供灵活的样式方案
- 📦 状态管理解决方案 (Pinia)
- 🔌 请求封装 (Alova)
- 🧪 单元测试支持 (Vitest)
- 🌙 暗色模式支持
- 📱 响应式布局

## 环境要求

- Node.js 版本: ^20.19.0 || >=22.12.0
- pnpm 包管理器

## 安装和使用

### 安装依赖

```bash
pnpm install
```

### 开发环境

启动开发服务器:

```bash
pnpm dev
```

### 构建项目

```
pnpm build
```

### 预览构建结果

```
pnpm preview
```

## 项目结构

```
src/
├── api/              # API 接口定义
├── components/       # 公共组件
├── composables/      # Vue 组合式函数
├── layout/           # 页面布局组件
├── locales/          # 国际化资源文件
├── register/         # 全局注册模块
├── request/          # 请求封装
├── router/           # 路由配置
├── store/            # 状态管理
├── style/            # 全局样式
├── theme/            # 主题配置
├── types/            # TypeScript 类型定义
├── utils/            # 工具函数
└── views/            # 页面视图
```

## 贡献者

<!-- automd:contributors -->

Made by [community](https://github.com/szmxx/template-vue3/graphs/contributors) 💛
<br><br>
<a href="https://github.com/szmxx/template-vue3/graphs/contributors">
<img src="https://contrib.rocks/image?repo=szmxx/template-vue3" />
</a>

<!-- /automd -->

## 许可证

MIT License
