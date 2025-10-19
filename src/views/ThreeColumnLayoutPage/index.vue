<script setup lang="ts">
import ThreeColumnLayout from '@/layout/ThreeColumnLayout/index.vue'
</script>

<template>
  <ThreeColumnLayout>
    <template #sidebar>
      <div class="p-4">
        <h3 class="font-semibold mb-4">
          Left Sidebar
        </h3>
        <ul class="space-y-2">
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Menu Item 1
            </router-link>
          </li>
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Menu Item 2
            </router-link>
          </li>
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Menu Item 3
            </router-link>
          </li>
        </ul>
      </div>
    </template>

    <template #header>
      <div class="flex justify-between items-center gap-4">
        <h1 class="text-xl font-bold">
          Three Column Layout
        </h1>
        <div class="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </template>

    <div class="p-6">
      <h2 class="text-2xl font-bold mb-4">
        Main Content
      </h2>
      <p class="mb-6 text-gray-600 dark:text-gray-300">
        This is the main content area in the three column layout.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="border rounded-lg p-4 shadow-sm">
          <h3 class="text-lg font-semibold mb-2">
            Section 1
          </h3>
          <p class="text-gray-600 dark:text-gray-300">
            Content for the first section in the main area.
          </p>
        </div>
        <div class="border rounded-lg p-4 shadow-sm">
          <h3 class="text-lg font-semibold mb-2">
            Section 2
          </h3>
          <p class="text-gray-600 dark:text-gray-300">
            Content for the second section in the main area.
          </p>
        </div>
      </div>
    </div>

    <template #aside>
      <div class="p-4">
        <h3 class="font-semibold mb-4">
          Right Sidebar
        </h3>
        <div class="space-y-4">
          <div class="border rounded p-3">
            <h4 class="font-medium mb-1">
              Information
            </h4>
            <p class="text-sm text-gray-600 dark:text-gray-300">
              This is the right sidebar content.
            </p>
          </div>
          <div class="border rounded p-3">
            <h4 class="font-medium mb-1">
              Notifications
            </h4>
            <ul class="text-sm space-y-1">
              <li class="text-blue-500">
                New message received
              </li>
              <li class="text-green-500">
                Task completed
              </li>
            </ul>
          </div>
        </div>
      </div>
    </template>
  </ThreeColumnLayout>
</template>
