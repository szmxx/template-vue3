<script setup lang="ts">
import MainLayout from '@/layout/MainLayout/index.vue'
</script>

<template>
  <MainLayout>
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
        <router-link to="/top-menu" class="hover:text-blue-500 transition">
          Top Menu
        </router-link>
        <router-link to="/three-column" class="hover:text-blue-500 transition">
          Three Column
        </router-link>
      </div>
    </template>

    <template #sidebar>
      <div class="p-4">
        <h3 class="font-semibold mb-2">
          Sidebar Menu
        </h3>
        <ul class="space-y-2">
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Dashboard
            </router-link>
          </li>
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Profile
            </router-link>
          </li>
          <li>
            <router-link to="/" class="block p-2 hover:bg-gray-100 dark:hover:bg-dark-200 rounded">
              Settings
            </router-link>
          </li>
        </ul>
      </div>
    </template>

    <template #breadcrumb>
      <div class="text-sm text-gray-500">
        Home / Main Layout
      </div>
    </template>

    <template #actions>
      <div class="flex items-center space-x-4">
        <LangToggle />
        <ThemeToggle />
      </div>
    </template>

    <div>
      <h1 class="text-3xl font-bold mb-4">
        Main Layout Page
      </h1>
      <p class="mb-6 text-gray-600 dark:text-gray-300">
        This is a page using the main layout with sidebar and top navigation.
      </p>
      <div class="bg-white dark:bg-dark-200 rounded-lg shadow p-6">
        <h2 class="text-xl font-semibold mb-4">
          Content Area
        </h2>
        <p class="mb-4">
          This is the main content area of the page. You can put any content here.
        </p>
        <p>
          The layout includes a header, sidebar, breadcrumb, and footer.
        </p>
      </div>
    </div>
  </mainlayout>
</template>
