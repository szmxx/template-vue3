<script setup lang="ts">
// 控制面板展开状态
const leftPanelExpanded = ref(true)
const rightPanelExpanded = ref(true)
</script>

<template>
  <div class="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
        Collapsible Panel Demo
      </h1>

      <div class="mb-6 p-4 bg-blue-100 dark:bg-blue-900 rounded-lg shadow">
        <h2 class="text-lg font-semibold mb-2 text-gray-800 dark:text-white">
          说明
        </h2>
        <ul class="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-200">
          <li>这是一个通用可折叠面板组件示例</li>
          <li>面板可以控制展开和收起</li>
          <li>手柄图标会根据面板状态旋转指示方向</li>
          <li>可以通过点击手柄来切换面板状态</li>
        </ul>
      </div>

      <div class="flex gap-4 h-[600px]">
        <!-- 左侧面板 -->
        <CommonPanel
          v-model="leftPanelExpanded"
          anchor="right"
          width="300px"
        >
          <div class="p-4 h-full">
            <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              Left Panel
            </h2>
            <p class="mb-4 text-gray-600 dark:text-gray-300">
              This is the content of the left collapsible panel.
            </p>
            <div class="bg-blue-50 dark:bg-blue-900/50 p-4 rounded-lg mb-4">
              <h3 class="font-medium text-gray-800 dark:text-white mb-2">
                Features
              </h3>
              <ul class="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Smooth expand/collapse animation</li>
                <li>Customizable width and position</li>
                <li>Intuitive handle control</li>
              </ul>
            </div>
          </div>
        </CommonPanel>

        <!-- 主内容区 -->
        <div class="flex-1 bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col">
          <h2 class="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
            Main Content
          </h2>
          <p class="mb-6 text-gray-600 dark:text-gray-300">
            This is the main content area. You can collapse panels on both sides using the handles.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-700/50">
              <h3 class="font-medium mb-3 text-gray-800 dark:text-white">
                Panel Controls
              </h3>
              <div class="flex flex-wrap gap-2">
                <button
                  class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors"
                  @click="leftPanelExpanded = !leftPanelExpanded"
                >
                  Toggle Left Panel
                </button>
                <button
                  class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"
                  @click="rightPanelExpanded = !rightPanelExpanded"
                >
                  Toggle Right Panel
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧面板 -->
        <CommonPanel
          v-model="rightPanelExpanded"
          anchor="left"
          width="250px"
        >
          <div class="p-4 h-full">
            <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              Right Panel
            </h2>
            <p class="mb-4 text-gray-600 dark:text-gray-300">
              Settings and other options can be placed here.
            </p>
            <div class="space-y-4">
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-700/30">
                <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Option 1</label>
                <input
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Enter text"
                >
              </div>
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-700/30">
                <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Option 2</label>
                <select class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>Choice A</option>
                  <option>Choice B</option>
                  <option>Choice C</option>
                </select>
              </div>
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-700/30">
                <label class="flex items-center">
                  <input
                    type="checkbox"
                    class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  >
                  <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Enable feature</span>
                </label>
              </div>
            </div>
          </div>
        </commonpanel>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 如果需要额外的样式可以在这里添加 */
</style>
