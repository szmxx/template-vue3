# Vue 3 前端开发规范（AI 辅助开发版）

> 本规范用于指导 AI 辅助生成符合项目标准的 Vue 3 代码

## 📋 技术栈声明

- **框架**: Vue 3 + Composition API (`<script setup>`)
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **样式**: UnoCSS（原子化 CSS）
- **工具库**: VueUse
- **HTTP**: Alova（已封装在 `request/` 目录）
- **国际化**: Vue I18n（已封装在 `locales/` 和 `composables/useLanguage.ts`）
- **主题**: 已封装在 `composables/useTheme.ts`
- **自动导入**: unplugin-auto-import（API）+ unplugin-vue-components（组件）

## 🚨 代码生成前的强制检查流程

### 第一步：检查自动导入配置（必须）

```typescript
// 📁 检查文件：vite.config.ts 或 nuxt.config.ts

// 生成的类型文件（参考用）
// - auto-imports.d.ts  → 查看哪些 API 已自动导入
// - components.d.ts    → 查看哪些组件已自动导入
```

**⚠️ 关键规则：**
- ✅ **自动导入的内容** = 直接使用，不需要 `import`
- ✅ **必须手动导入的内容** = 类型定义（`import type`）和 API 函数（`import { xxx } from '@/api/xxx'`）

### 第二步：组件和功能检查（按优先级）

#### 优先级决策树

```
用户需求
    ↓
【1】检查本地组件库
    ├─ 目录：src/components/**/*.vue
    ├─ 检查：index.ts 导出文件
    └─ 策略：如果有 80% 匹配的组件 → 微调复用（推荐）
    ↓ 没有？
【2】检查项目组件库
    ├─ 文件：package.json dependencies
    ├─ 常见：Element Plus / Ant Design Vue / Naive UI / Arco Design / TDesign
    └─ 策略：有现成的 → 直接使用（禁止重复造轮子）
    ↓ 没有？
【3】检查 VueUse 工具
    ├─ 地址：https://vueuse.org
    └─ 策略：有现成的 → 直接使用（已自动导入）
    ↓ 没有？
【4】自己实现
    └─ 使用：HTML 元素 + UnoCSS（项目配置的样式）
```

### 第三步：样式检查（必须）

```typescript
// 📁 检查文件优先级
1. uno.config.ts 或 unocss.config.ts        // ← 最高优先级
2. styles/variables.css                      // ← CSS 变量定义
3. style/theme/*.scss                        // ← 主题配置

// 必须使用的样式来源
✅ theme.colors     → 颜色（如 primary / success / danger）
✅ theme.spacing    → 间距（如 0-20 的数字）
✅ theme.fontSize   → 字体大小
✅ shortcuts        → 预设类（如 btn / card / input）

// 禁止使用
❌ 任意值：class="p-[13px] text-[#3b82f6]"
❌ 内联样式：style="color: red"
❌ 未定义的类：bg-blue-500（除非配置中有）
```

## 📝 代码编写规范

### 1. 项目组织规范

#### 1.1 目录结构管理

**强制使用目录管理，避免文件平铺：**

**❌ 错误示例（文件平铺）：**
```
src/
├── components/
│   ├── UserCard.vue       # ❌ 所有组件平铺
│   ├── UserList.vue
│   ├── ProductCard.vue
│   ├── ProductList.vue
│   └── Header.vue
```

#### 1.2 静态配置管理

**所有静态数据必须使用 `config.ts` 单独管理，严禁与逻辑代码混合：**

```typescript
// ✅ src/user/config.ts
export const USER_STATUS = {
  ACTIVE: 1,
  INACTIVE: 0,
  BANNED: -1
} as const

// 导出类型
export type UserStatus = typeof USER_STATUS[keyof typeof USER_STATUS]
```

**❌ 错误示例（配置与逻辑混合）：**
```typescript
// ❌ src/user/index.ts
export function useUser() {
  // ❌ 配置写在逻辑代码里
  const USER_STATUS = { ACTIVE: 1, INACTIVE: 0 }
  const PAGE_SIZE = 20

  const fetchUsers = async () => {
    // ...
  }
}
```

#### 1.3 工具函数管理

**强制规则：**
1. ✅ **优先使用 NPM 包工具函数**（如 dayjs、lodash-es）
2. ✅ **所有自定义工具函数必须放在 `utils/` 目录**
3. ✅ **禁止重复实现已有的工具函数**
4. ✅ **按功能模块组织工具函数**

**优先级：**
```
NPM 包工具函数（dayjs/lodash-es/radash 等）
    ↓
VueUse 工具函数
    ↓
项目 utils/ 自定义工具
    ↓
禁止在组件/composables 中实现工具函数
```

**常用 NPM 工具包：**

| 功能 | 推荐包 | 使用场景 |
|------|--------|---------|
| 日期处理 | `dayjs` | 格式化、计算、比较日期 |
| 数组/对象操作 | `lodash-es` | debounce、throttle、深拷贝、数据处理 |
| 加密 | `crypto-js` | MD5、SHA256 等 |
| UUID | `uuid` | 生成唯一 ID |
| 颜色处理 | `colord` | 颜色转换、操作 |

**❌ 错误示例（重复实现）：**

```typescript
// ❌ 不要在组件中实现工具函数
<script setup lang="ts">
// ❌ 错误：手动实现日期格式化
const formatDate = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
// ✅ 正确：使用 dayjs
import { formatDate } from '@/utils/format/date'
</script>
```

### 2. 组件结构规范

```vue
<script setup lang="ts">
// ==================== 导入顺序 ====================
// 1. 类型定义（必须手动导入）
import type { User, UserQuery } from '@/types/user'

// 2. API 函数（必须手动导入）
import { getUserList, updateUser } from '@/api/user'

// 3. 本地组件（如果未自动导入）
// import UserCard from './components/UserCard.vue'

// 4. Vue API（通常自动导入，无需写 import）
// ref, computed, watch, onMounted 等都自动导入

// 5. VueUse（通常自动导入）
// useMouse, useDark, useLocalStorage 等都自动导入

// 6. Pinia Store（通常自动导入）
// const userStore = useUserStore()
</script>
```

### 3. Composables 规范

**使用方式**（假设 composables 已自动导入）：
```vue
<script setup lang="ts">
// 直接使用，无需 import
const { user, loading, refresh, update } = useUser(1)
</script>
```

### 4. API 管理规范（Alova）

```typescript
// src/api/user.ts

import type { User, UserQuery } from '@/types/user'
import { request } from '@/request' // ← 使用项目封装的请求方法

/**
 * 获取用户列表
 */
export function getUserList(params?: UserQuery) {
  return request.get<User[]>('/api/users', { params })
}
```

**⚠️ 禁止事项：**
```typescript
// ❌ 不要直接使用 fetch/axios
// ✅ 必须在 api/ 目录定义并导入
import { getUserList } from '@/api/user'

fetch('/api/users')
axios.get('/api/users')

// ❌ 不要在组件中写请求 URL
const res = await request.Get('/api/users')
const res = await getUserList()
```

### 5. Pinia Store 规范

**使用方式**（假设 stores 已自动导入）：
```vue
<script setup lang="ts">
// 直接使用，无需 import
const userStore = useUserStore()
const { isLoggedIn } = storeToRefs(userStore) // storeToRefs 自动导入
// 调用方法
await userStore.login('admin', '123456')
</script>
```

## 🎨 样式规范

### 1. 颜色使用

```vue
<template>
  <!-- ✅ 使用主题色变量 -->
  <button class="bg-primary text-primary-foreground">
    主要按钮
  </button>

  <div class="bg-success text-success-foreground">
    成功提示
  </div>

  <!-- ✅ 使用语义化颜色 -->
  <p class="text-foreground">
    正常文字
  </p>
  <p class="text-muted">
    次要文字
  </p>
  <p class="text-danger">
    错误文字
  </p>

  <!-- ❌ 禁止硬编码颜色 -->
  <button class="bg-[#3b82f6]">
    错误
  </button>
  <button style="background: blue">
    错误
  </button>
</template>
```

### 2. 间距和尺寸

```vue
<template>
  <!-- ✅ 使用配置的间距值 -->
  <div class="p-4 m-2 gap-3">
    <div class="w-full h-20" />
  </div>

  <!-- ✅ 使用响应式 -->
  <div class="p-2 md:p-4 lg:p-6">
    响应式间距
  </div>

  <!-- ❌ 禁止任意值 -->
  <div class="p-[13px] w-[234px]">
    错误
  </div>
</template>
```

### 3. 图标使用优先级

```
1. 本地已有的 SVG（src/icon/svg）
   ↓
2. UnoCSS 图标集（i-carbon-xxx / i-mdi-xxx）
   ↓
3. Iconfont（最后选择）
```

```vue
<template>
  <!-- 方式 1: UnoCSS 图标集 -->
  <div class="i-carbon-user text-xl" />
  <div class="i-mdi-home text-2xl text-primary" />

  <!-- 方式 2: 本地 SVG（如果配置了 FileSystemIconLoader） -->
  <div class="i-custom-logo" />

  <!-- 方式 3: Iconfont -->
  <i class="iconfont icon-user" />
</template>
```

### 4. 暗色模式

```vue
<script setup lang="ts">
// 假设已自动导入
const { theme, toggleTheme } = useTheme()
</script>

  <!-- ✅ 使用 composables/useTheme.ts -->
<template>
  <!-- ✅ 使用主题色（自动适配） -->
  <div class="bg-primary text-primary" @click="toggleTheme">
    自动适配暗色模式
  </div>

  <!-- ✅ 特殊情况手动指定 -->
  <div class="bg-white dark:bg-default-800">
    手动适配
  </div>
</template>
```

## ✅ 代码质量检查清单

### 编码前检查

- [ ] 查看 `vite.config.ts` 确认自动导入配置
- [ ] 查看 `auto-imports.d.ts` 确认可用 API
- [ ] 查看 `components.d.ts` 确认可用组件
- [ ] 查看 `uno.config.ts` 确认样式配置
- [ ] 查看 `src/components/` 确认本地组件
- [ ] 查看 `src/utils/` 确认工具函数
- [ ] 查看 `src/config/` 或 */config.ts 确认静态配置
- [ ] 查看 `package.json` 确认组件库和工具库

### 代码编写检查

- [ ] Props 有类型定义和默认值
- [ ] 静态配置在 `config.ts` 文件中定义
- [ ] 工具函数在 `utils/` 目录中定义
- [ ] 优先使用 NPM 包工具函数（dayjs/lodash-es 等）
- [ ] 同模块文件使用目录管理，不平铺
- [ ] 类型定义手动导入（`import type`）
- [ ] API 函数手动导入（`import { xxx } from '@/api'`）
- [ ] Vue API 和 VueUse 等依赖自动导入（无需 import）
- [ ] 复杂逻辑抽离到 composables
- [ ] 组件不超过 200 行
- [ ] 使用 UnoCSS 配置的样式
- [ ] 无任意值和内联样式
- [ ] 所有异步操作有错误处理
- [ ] 加载状态有视觉反馈
- [ ] 交互元素有 hover/active 状态

### 提交前检查

- [ ] 代码通过 ESLint 检查
- [ ] 响应式适配完成（移动端）
- [ ] 暗色模式适配完成
- [ ] 无 console.log 残留
- [ ] 无未使用的导入
- [ ] 无 any 类型（特殊情况用 unknown）

## ❌ 绝对禁止

### 组件和功能
- ❌ 重复实现本地组件库已有的组件
- ❌ 重复实现组件库已有的功能
- ❌ 重复实现 VueUse 已有的工具
- ❌ 重复实现 NPM 包已有的工具函数（dayjs/lodash-es 等）
- ❌ 在组件或 composables 中实现工具函数
- ❌ 静态配置与逻辑代码混合
- ❌ 文件平铺，不使用目录管理
- ❌ 绕过 `request/` 封装直接用 fetch/axios

### 样式
- ❌ 内联样式 `style="..."`
- ❌ 任意值 `class="p-[13px] bg-[#3b82f6]"`
- ❌ 未定义的颜色类（如 `bg-blue-500`，除非配置中有）
- ❌ 点击目标小于 32px
- ❌ 纯颜色传达信息（必须配合图标/文字）

### 代码质量
- ❌ 使用 `var` 声明
- ❌ 使用 `any` 类型
- ❌ 深层嵌套超过 3 层
- ❌ 函数超过 50 行
- ❌ 在 template 中写复杂表达式
- ❌ 缺少错误处理的异步操作

## 🎯 快速参考

### 导入规则速查

| 内容 | 是否需要导入 | 示例 |
|------|-------------|------|
| **类型定义** | ✅ 必须手动导入 | `import type { User } from '@/types'` |
| **API 函数** | ✅ 必须手动导入 | `import { getUserList } from '@/api/user'` |
| **Vue API** | ❌ 通常自动导入 | `ref`, `computed`, `watch` 等 |
| **VueUse** | ❌ 通常自动导入 | `useMouse`, `useDark` 等 |
| **Composables** | ❌ 通常自动导入 | `useTheme` 等 |
| **Store** | ❌ 通常自动导入 | `useUserStore` 等 |
| **组件** | ❌ 通常自动导入 | 本地组件和组件库组件 |

### 样式类速查

| 类型 | 示例 | 说明 |
|------|------|------|
| **主题色** | `bg-primary`, `text-primary` | 自动适配暗色模式 |
| **语义色** | `text-secondary`, `text-tertiary` | 推荐使用 |
| **间距** | `p-4`, `m-2`, `gap-3` | 使用配置值 |
| **响应式** | `md:p-4`, `lg:text-xl` | 移动优先 |

## 📚 总结

### 核心开发流程
```
1. 【配置检查】查看自动导入配置
         ↓
2. 【组件检查】本地组件 → 组件库 → VueUse → 自己实现
         ↓
3. 【工具检查】NPM 包 → VueUse → utils/ → 禁止重复实现
         ↓
4. 【配置检查】查看 config/ 目录 和 config.ts ，使用已有配置
         ↓
5. 【样式检查】uno.config.ts → 使用 shortcuts 和主题色等配置
         ↓
6. 【目录规划】同模块使用目录管理，不平铺文件
         ↓
7. 【编码规则】手动导入类型和 API，其他依赖自动导入
         ↓
8. 【质量检查】类型安全 + 错误处理 + 响应式适配
```

### 记住四个原则

1. **复用优先** - 先找现成的，再自己写（NPM 包 > VueUse > 项目 utils）
2. **配置分离** - 静态配置单独管理，不与逻辑混合
3. **目录组织** - 同模块使用目录管理，避免文件平铺
4. **类型安全** - 明确类型，完善错误处理
