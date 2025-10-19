<script setup lang="ts">
import { reactive, ref } from 'vue'

// 列表操作相关
const items = reactive([
  { id: 1, name: '项目 1', color: 'bg-blue-500' },
  { id: 2, name: '项目 2', color: 'bg-green-500' },
  { id: 3, name: '项目 3', color: 'bg-yellow-500' },
  { id: 4, name: '项目 4', color: 'bg-purple-500' },
  { id: 5, name: '项目 5', color: 'bg-pink-500' },
])

const nextId = ref(6)

// 模态框相关
const showModal = ref(false)

// 页面切换相关
const currentPage = ref('home')

// 共享元素过渡相关
const showDetail = ref(false)
const selectedCard = ref(0)

// 添加列表项
function addItem() {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    items.push({ id: nextId.value, name: `项目 ${nextId.value}`, color: getRandomColor() })
    nextId.value++
    return
  }

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    items.push({ id: nextId.value, name: `项目 ${nextId.value}`, color: getRandomColor() })
    nextId.value++
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 添加项目时使用从中心点扩散的动画
    const x = window.innerWidth / 2
    const y = window.innerHeight / 2
    const endRadius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    )

    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ]

    document.documentElement.animate(
      {
        clipPath,
        opacity: [0, 1],
      },
      {
        duration: 500,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      },
    )
  }).catch((error: any) => {
    // 如果动画执行出错，直接添加项目
    console.warn('Add item transition failed:', error)
    items.push({ id: nextId.value, name: `项目 ${nextId.value}`, color: getRandomColor() })
    nextId.value++
  })
}

// 删除列表项
function removeItem(id: number, event: MouseEvent) {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    const index = items.findIndex(item => item.id === id)
    if (index !== -1) {
      items.splice(index, 1)
    }
    return
  }

  // 获取点击位置
  const x = event.clientX
  const y = event.clientY

  // 计算最大半径（从点击点到最远角的距离）
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    const index = items.findIndex(item => item.id === id)
    if (index !== -1) {
      items.splice(index, 1)
    }
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 删除项目时使用从点击点收缩的动画，带有旋转效果
    const clipPath = [
      `circle(${endRadius}px at ${x}px ${y}px)`,
      `circle(0px at ${x}px ${y}px)`,
    ]

    document.documentElement.animate(
      {
        duration: 400,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-old(root)',
        fill: 'both',
      },
    )
  }).catch((error: any) => {
    // 如果动画执行出错，直接删除项目
    console.warn('Remove item transition failed:', error)
    const index = items.findIndex(item => item.id === id)
    if (index !== -1) {
      items.splice(index, 1)
    }
  })
}

// 获取随机颜色
function getRandomColor() {
  const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-red-500']
  return colors[Math.floor(Math.random() * colors.length)]
}

// 切换模态框
function toggleModal(event: MouseEvent) {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    showModal.value = !showModal.value
    return
  }

  // 获取点击位置
  const x = event.clientX
  const y = event.clientY

  // 计算最大半径（从点击点到最远角的距离）
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    showModal.value = !showModal.value
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    if (showModal.value) {
      // 模态框打开动画 - 从点击位置扩散，带有缩放效果
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ]

      document.documentElement.animate(
        {
          clipPath,
          transform: ['scale(0.8)', 'scale(1)'],
        },
        {
          duration: 600,
          easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          pseudoElement: '::view-transition-new(root)',
          fill: 'both',
        },
      )
    }
    else {
      // 模态框关闭动画 - 收缩到点击位置，带有缩放效果
      const clipPath = [
        `circle(${endRadius}px at ${x}px ${y}px)`,
        `circle(0px at ${x}px ${y}px)`,
      ]

      document.documentElement.animate(
        {
          clipPath,
          transform: ['scale(1)', 'scale(0.8)'],
        },
        {
          duration: 400,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-old(root)',
          fill: 'both',
        },
      )
    }
  }).catch((error: any) => {
    // 如果动画执行出错，直接切换状态
    console.warn('Modal transition failed:', error)
    showModal.value = !showModal.value
  })
}

// 页面切换
function switchPage(page: string, event: MouseEvent) {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    currentPage.value = page
    return
  }

  // 获取点击位置
  const x = event.clientX
  const y = event.clientY

  // 计算最大半径（从点击点到最远角的距离）
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    currentPage.value = page
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 页面切换动画 - 从点击位置扩散，带有滑动效果
    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ]

    document.documentElement.animate(
      {
        clipPath,
        transform: ['translateY(20px)', 'translateY(0)'],
      },
      {
        duration: 600,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      },
    )
  }).catch((error: any) => {
    // 如果动画执行出错，直接切换状态
    console.warn('Page transition failed:', error)
    currentPage.value = page
  })
}

// 共享元素过渡演示
function showSharedElementDemo(cardNumber: number, event: MouseEvent) {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    selectedCard.value = cardNumber
    showDetail.value = !showDetail.value
    return
  }

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    selectedCard.value = cardNumber
    showDetail.value = !showDetail.value
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 共享元素过渡时使用从点击点扩散的动画
    document.documentElement.animate(
      {
        duration: 600,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        pseudoElement: '::view-transition-new(root)',
      },
    )
  }).catch((error: any) => {
    // 如果动画执行出错，直接切换状态
    console.warn('View transition failed:', error)
    selectedCard.value = cardNumber
    showDetail.value = !showDetail.value
  })
}

// 重置列表
function resetList() {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    items.length = 0
    items.push(
      { id: 1, name: '项目 1', color: 'bg-blue-500' },
      { id: 2, name: '项目 2', color: 'bg-green-500' },
      { id: 3, name: '项目 3', color: 'bg-yellow-500' },
      { id: 4, name: '项目 4', color: 'bg-purple-500' },
      { id: 5, name: '项目 5', color: 'bg-pink-500' },
    )
    nextId.value = 6
    return
  }

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    items.length = 0
    items.push(
      { id: 1, name: '项目 1', color: 'bg-blue-500' },
      { id: 2, name: '项目 2', color: 'bg-green-500' },
      { id: 3, name: '项目 3', color: 'bg-yellow-500' },
      { id: 4, name: '项目 4', color: 'bg-purple-500' },
      { id: 5, name: '项目 5', color: 'bg-pink-500' },
    )
    nextId.value = 6
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 重置列表时使用从中心点扩散的动画，带有淡入效果
    const x = window.innerWidth / 2
    const y = window.innerHeight / 2
    const endRadius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    )

    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ]

    document.documentElement.animate(
      {
        clipPath,
        opacity: [0, 1],
        transform: ['translateX(-20px)', 'translateX(0)'],
      },
      {
        duration: 600,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      },
    )
  }).catch((error: any) => {
    // 如果动画执行出错，直接重置列表
    console.warn('Reset list transition failed:', error)
    items.length = 0
    items.push(
      { id: 1, name: '项目 1', color: 'bg-blue-500' },
      { id: 2, name: '项目 2', color: 'bg-green-500' },
      { id: 3, name: '项目 3', color: 'bg-yellow-500' },
      { id: 4, name: '项目 4', color: 'bg-purple-500' },
      { id: 5, name: '项目 5', color: 'bg-pink-500' },
    )
    nextId.value = 6
  })
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">
        View Transition API 演示
      </h1>
      <p class="text-gray-600 dark:text-gray-300">
        展示 View Transition API 的多种应用场景
      </p>
    </div>

    <div class="mb-8 flex flex-wrap gap-4">
      <button
        class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        @click="addItem"
      >
        添加项目
      </button>

      <button
        class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
        @click="toggleModal"
      >
        {{ showModal ? '关闭' : '打开' }} 模态框
      </button>

      <button
        class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        @click="resetList"
      >
        重置列表
      </button>
    </div>

    <!-- 模态框 -->
    <div v-if="showModal" class="fixed inset-0 flex items-center justify-center z-50">
      <div class="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />
      <div class="relative bg-white dark:bg-gray-800 rounded-lg p-6 w-96 max-w-[90vw] shadow-2xl">
        <h3 class="text-xl font-bold mb-4">
          模态框演示
        </h3>
        <p class="mb-4">
          这是使用 View Transition API 实实现的模态框动画效果。
        </p>
        <p class="mb-4">
          模态框带有一个半透明的背景，增强了视觉焦点。
        </p>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          @click="toggleModal"
        >
          关闭模态框
        </button>
      </div>
    </div>

    <!-- 页面切换演示 -->
    <div class="mb-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
      <h2 class="text-xl font-semibold mb-4">
        页面切换演示
      </h2>
      <div class="flex flex-wrap gap-2 mb-4">
        <button
          class="px-4 py-2 rounded transition"
          :class="currentPage === 'home'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'"
          @click="switchPage('home', $event)"
        >
          首页
        </button>
        <button
          class="px-4 py-2 rounded transition"
          :class="currentPage === 'profile'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'"
          @click="switchPage('profile', $event)"
        >
          个人资料
        </button>
        <button
          class="px-4 py-2 rounded transition"
          :class="currentPage === 'settings'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'"
          @click="switchPage('settings', $event)"
        >
          设置
        </button>
      </div>

      <div class="p-4 bg-white dark:bg-gray-800 rounded border">
        <div v-if="currentPage === 'home'">
          <h3 class="text-lg font-semibold mb-2">
            首页内容
          </h3>
          <p class="mb-4">
            欢迎来到首页！这里展示了一些基本内容。
          </p>
          <div class="grid grid-cols-3 gap-2">
            <div class="h-16 bg-blue-200 dark:bg-blue-700 rounded" />
            <div class="h-16 bg-green-200 dark:bg-green-700 rounded" />
            <div class="h-16 bg-yellow-200 dark:bg-yellow-700 rounded" />
          </div>
        </div>
        <div v-else-if="currentPage === 'profile'">
          <h3 class="text-lg font-semibold mb-2">
            个人资料
          </h3>
          <p class="mb-4">
            这里是您的个人资料页面，包含您的个人信息。
          </p>
          <div class="space-y-3">
            <div class="flex items-center">
              <div class="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600 mr-3" />
              <div>
                <div class="h-4 bg-gray-200 dark:bg-gray-600 rounded w-24 mb-2" />
                <div class="h-3 bg-gray-200 dark:bg-gray-600 rounded w-32" />
              </div>
            </div>
          </div>
        </div>
        <div v-else-if="currentPage === 'settings'">
          <h3 class="text-lg font-semibold mb-2">
            设置
          </h3>
          <p class="mb-4">
            在设置页面中，您可以自定义应用的各种选项。
          </p>
          <div class="space-y-4">
            <div class="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded">
              <span>通知设置</span>
              <div class="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full" />
            </div>
            <div class="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded">
              <span>隐私设置</span>
              <div class="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 列表操作演示 -->
    <div class="mb-8">
      <h2 class="text-xl font-semibold mb-4">
        列表操作演示
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="item in items"
          :key="item.id"
          :data-id="item.id"
          class="relative border rounded-lg p-4 shadow-sm bg-white dark:bg-gray-800"
          :style="{ viewTransitionName: `list-item-${item.id}` }"
        >
          <div class="flex items-center mb-2">
            <div class="w-4 h-4 rounded-full mr-2" :class="item.color" />
            <h3 class="font-semibold">
              {{ item.name }}
            </h3>
          </div>
          <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">
            这是一个列表项，演示了使用 View Transition API 实现的列表操作动画。
          </p>
          <button
            class="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition"
            @click="removeItem(item.id, $event)"
          >
            删除
          </button>
        </div>
      </div>
    </div>

    <!-- 共享元素过渡演示 -->
    <div class="mb-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
      <h2 class="text-xl font-semibold mb-4">
        共享元素过渡演示
      </h2>
      <p class="mb-4">
        点击下面的卡片查看共享元素过渡效果：
      </p>

      <!-- 卡片网格 -->
      <div v-if="!showDetail" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div
          class="bg-white dark:bg-gray-800 rounded-lg p-4 cursor-pointer transition-transform hover:scale-105"
          :style="{ viewTransitionName: 'card-1' }"
          @click="showSharedElementDemo(1, $event)"
        >
          <div
            class="bg-blue-500 w-12 h-12 rounded-lg mb-2 card-element"
          />
          <h3 class="font-semibold">
            卡片 1
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            点击查看详情
          </p>
        </div>
        <div
          class="bg-white dark:bg-gray-800 rounded-lg p-4 cursor-pointer transition-transform hover:scale-105"
          :style="{ viewTransitionName: 'card-2' }"
          @click="showSharedElementDemo(2, $event)"
        >
          <div
            class="bg-green-500 w-12 h-12 rounded-lg mb-2 card-element"
          />
          <h3 class="font-semibold">
            卡片 2
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            点击查看详情
          </p>
        </div>
        <div
          class="bg-white dark:bg-gray-800 rounded-lg p-4 cursor-pointer transition-transform hover:scale-105"
          :style="{ viewTransitionName: 'card-3' }"
          @click="showSharedElementDemo(3, $event)"
        >
          <div
            class="bg-purple-500 w-12 h-12 rounded-lg mb-2 card-element"
          />
          <h3 class="font-semibold">
            卡片 3
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            点击查看详情
          </p>
        </div>
      </div>

      <!-- 详情视图 -->
      <div v-else class="bg-white dark:bg-gray-800 rounded-lg p-6 transition-all duration-300">
        <h3
          class="text-2xl font-bold mb-4 transition-all duration-300"
          :style="{ viewTransitionName: `card-${selectedCard}` }"
        >
          卡片 {{ selectedCard }} 详情
        </h3>
        <div
          class="w-24 h-24 rounded-lg mb-4 mx-auto card-element transition-all duration-300"
          :class="{
            'bg-blue-500': selectedCard === 1,
            'bg-green-500': selectedCard === 2,
            'bg-purple-500': selectedCard === 3,
          }"
        />
        <p class="mb-4 transition-all duration-300">
          这是卡片 {{ selectedCard }} 的详细信息。使用 View Transition API 实现了从网格到详情视图的平滑过渡动画。
        </p>
        <p class="mb-6 transition-all duration-300">
          共享元素过渡是 View Transition API 的一个重要功能，它可以在不同视图之间创建连续的视觉体验。
        </p>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300"
          @click="showSharedElementDemo(selectedCard, $event)"
        >
          返回
        </button>
      </div>
    </div>

    <!-- 说明 -->
    <div class="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
      <h2 class="text-lg font-semibold mb-2">
        View Transition API 应用场景
      </h2>
      <ul class="list-disc pl-5 space-y-1">
        <li><strong>主题切换</strong> - 平滑地在浅色和深色主题之间切换</li>
        <li><strong>列表操作</strong> - 添加或删除列表项时的流畅动画</li>
        <li><strong>模态框</strong> - 打开和关闭模态框时的过渡动画</li>
        <li><strong>页面切换</strong> - 在不同页面或视图之间切换时的动画</li>
        <li><strong>共享元素过渡</strong> - 元素在不同状态间的连续动画</li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* 共享元素过渡样式 */
::view-transition-old(card-1),
::view-transition-new(card-1),
::view-transition-old(card-2),
::view-transition-new(card-2),
::view-transition-old(card-3),
::view-transition-new(card-3),
::view-transition-old(list-item-*),
::view-transition-new(list-item-*) {
  animation-duration: 0.6s;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: both;
}

/* 确保卡片元素可见性 */
.card-element {
  display: block;
  will-change: transform;
}

/* 模态框背景模糊效果 */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
</style>
