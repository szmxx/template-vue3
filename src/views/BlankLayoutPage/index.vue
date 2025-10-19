<script setup lang="ts">
import BlankLayout from '@/layout/BlankLayout/index.vue'
</script>

<template>
  <BlankLayout>
    <div class="h-full flex flex-col items-center justify-center bg-gray-50 dark:bg-dark">
      <h1 class="text-3xl font-bold mb-4">
        Blank Layout Page
      </h1>
      <p class="mb-6 text-gray-600 dark:text-gray-300">
        This is a page using the blank layout
      </p>
      <router-link to="/" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Back to Home
      </router-link>
    </div>
  </BlankLayout>
</template>
