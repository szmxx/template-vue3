<script setup lang="ts">
import TopMenuLayout from '@/layout/TopMenuLayout/index.vue'
</script>

<template>
  <TopMenuLayout>
    <template #logo>
      <div class="font-bold text-xl">
        Logo
      </div>
    </template>

    <template #navbar>
      <div class="flex space-x-6">
        <router-link to="/" class="hover:text-blue-500 transition">
          Home
        </router-link>
        <router-link to="/blank" class="hover:text-blue-500 transition">
          Blank
        </router-link>
        <router-link to="/main" class="hover:text-blue-500 transition">
          Main
        </router-link>
        <router-link to="/three-column" class="hover:text-blue-500 transition">
          Three Column
        </router-link>
      </div>
    </template>

    <template #actions>
      <div class="flex items-center space-x-4">
        <LangToggle />
        <ThemeToggle />
      </div>
    </template>

    <template #footer>
      <div class="text-center">
        © 2025 Top Menu Layout Example
      </div>
    </template>

    <div class="p-6">
      <h1 class="text-3xl font-bold mb-4">
        Top Menu Layout Page
      </h1>
      <p class="mb-6 text-gray-600 dark:text-gray-300">
        This is a page using the top menu layout with navigation bar at the top.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <h2 class="text-xl font-semibold mb-2">
            Feature 1
          </h2>
          <p class="text-gray-600 dark:text-gray-300">
            Description of feature 1
          </p>
        </div>
        <div class="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <h2 class="text-xl font-semibold mb-2">
            Feature 2
          </h2>
          <p class="text-gray-600 dark:text-gray-300">
            Description of feature 2
          </p>
        </div>
        <div class="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <h2 class="text-xl font-semibold mb-2">
            Feature 3
          </h2>
          <p class="text-gray-600 dark:text-gray-300">
            Description of feature 3
          </p>
        </div>
      </div>
    </div>
  </TopMenuLayout>
</template>
