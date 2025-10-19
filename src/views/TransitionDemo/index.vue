<script setup lang="ts">
import { ref } from 'vue'

// 控制各种动画的显示状态
const showFade = ref(false)
const showSlideFade = ref(false)
const showSlideFadeY = ref(false)
const showScale = ref(false)
const showBounce = ref(false)
const showFadeSlideX = ref(false)
const showFadeSlideY = ref(false)
const showZoomFade = ref(false)

// 切换所有动画的显示状态
function toggleAll() {
  showFade.value = !showFade.value
  showSlideFade.value = !showSlideFade.value
  showSlideFadeY.value = !showSlideFadeY.value
  showScale.value = !showScale.value
  showBounce.value = !showBounce.value
  showFadeSlideX.value = !showFadeSlideX.value
  showFadeSlideY.value = !showFadeSlideY.value
  showZoomFade.value = !showZoomFade.value
}

// 重置所有动画状态
function resetAll() {
  showFade.value = false
  showSlideFade.value = false
  showSlideFadeY.value = false
  showScale.value = false
  showBounce.value = false
  showFadeSlideX.value = false
  showFadeSlideY.value = false
  showZoomFade.value = false
}
</script>

<template>
  <main class="p-4 md:p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">
        过渡动画示例
      </h1>
      <p class="text-gray-600 dark:text-gray-300">
        这是一个展示项目中可用过渡动画的示例页面
      </p>
    </div>

    <div class="mb-8 flex flex-wrap gap-4">
      <button
        class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        @click="toggleAll"
      >
        切换所有动画
      </button>
      <button
        class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        @click="resetAll"
      >
        重置动画
      </button>
    </div>

    <div class="mb-6 p-4 bg-blue-100 dark:bg-blue-900 rounded">
      <h2 class="text-lg font-semibold mb-2">
        说明
      </h2>
      <ul class="list-disc pl-5 space-y-1">
        <li>面板收起后，手柄仍然可见（符合要求）</li>
        <li>鼠标悬停在手柄上时，会显示视觉反馈</li>
        <li>手柄图标会根据面板状态旋转指示方向</li>
        <li>可以通过按钮或点击手柄来切换面板状态</li>
        <li>
          <router-link
            class="text-blue-600 dark:text-blue-400 hover:underline"
            to="/transition/collapsible-handle"
          >
            查看独立手柄组件示例
          </router-link>
        </li>
        <li>
          <router-link
            class="text-blue-600 dark:text-blue-400 hover:underline"
            to="/transition/view-transition"
          >
            查看 View Transition API 更多应用场景
          </router-link>
        </li>
      </ul>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Fade 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Fade 动画
        </h3>
        <transition name="fade">
          <div v-if="showFade" class="bg-blue-100 dark:bg-blue-900 p-4 rounded text-center">
            <p>Fade 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          @click="showFade = !showFade"
        >
          {{ showFade ? '隐藏' : '显示' }} Fade
        </button>
      </div>

      <!-- Slide Fade 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Slide Fade 动画 (水平)
        </h3>
        <transition name="slide-fade">
          <div v-if="showSlideFade" class="bg-green-100 dark:bg-green-900 p-4 rounded text-center">
            <p>Slide Fade 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          @click="showSlideFade = !showSlideFade"
        >
          {{ showSlideFade ? '隐藏' : '显示' }} Slide Fade
        </button>
      </div>

      <!-- Slide Fade Y 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Slide Fade 动画 (垂直)
        </h3>
        <transition name="slide-fade-y">
          <div v-if="showSlideFadeY" class="bg-yellow-100 dark:bg-yellow-900 p-4 rounded text-center">
            <p>Slide Fade Y 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
          @click="showSlideFadeY = !showSlideFadeY"
        >
          {{ showSlideFadeY ? '隐藏' : '显示' }} Slide Fade Y
        </button>
      </div>

      <!-- Scale 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Scale 动画
        </h3>
        <transition name="scale">
          <div v-if="showScale" class="bg-purple-100 dark:bg-purple-900 p-4 rounded text-center">
            <p>Scale 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
          @click="showScale = !showScale"
        >
          {{ showScale ? '隐藏' : '显示' }} Scale
        </button>
      </div>

      <!-- Fade Slide X 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Fade Slide X 动画
        </h3>
        <transition name="fade-slide-x">
          <div v-if="showFadeSlideX" class="bg-indigo-100 dark:bg-indigo-900 p-4 rounded text-center">
            <p>Fade Slide X 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
          @click="showFadeSlideX = !showFadeSlideX"
        >
          {{ showFadeSlideX ? '隐藏' : '显示' }} Fade Slide X
        </button>
      </div>

      <!-- Fade Slide Y 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Fade Slide Y 动画
        </h3>
        <transition name="fade-slide-y">
          <div v-if="showFadeSlideY" class="bg-teal-100 dark:bg-teal-900 p-4 rounded text-center">
            <p>Fade Slide Y 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition"
          @click="showFadeSlideY = !showFadeSlideY"
        >
          {{ showFadeSlideY ? '隐藏' : '显示' }} Fade Slide Y
        </button>
      </div>

      <!-- Zoom Fade 动画 -->
      <div class="border rounded-lg p-6 shadow-sm bg-white dark:bg-dark-400">
        <h3 class="text-lg font-semibold mb-4">
          Zoom Fade 动画
        </h3>
        <transition name="zoom-fade">
          <div v-if="showZoomFade" class="bg-orange-100 dark:bg-orange-900 p-4 rounded text-center">
            <p>Zoom Fade 动画效果</p>
          </div>
        </transition>
        <button
          class="mt-4 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
          @click="showZoomFade = !showZoomFade"
        >
          {{ showZoomFade ? '隐藏' : '显示' }} Zoom Fade
        </button>
      </div>
    </div>
    <router-view />
  </main>
</template>

<style scoped>
/* 如果需要额外的样式可以在这里添加 */
</style>
