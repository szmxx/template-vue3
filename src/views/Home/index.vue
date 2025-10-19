<script setup lang="ts">
import HelloWorld from '@/components/HelloWorld.vue'
import LangToggle from '@/components/LangToggle.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { LAYOUT_CONFIGS } from './config'

const { t } = useI18n()
</script>

<template>
  <main class="p-4 md:p-8 max-w-6xl mx-auto">
    <div class="flex justify-end gap-4 border-b pb-4">
      <ThemeToggle />
      <LangToggle />
    </div>

    <HelloWorld :msg="t('message.hello')" />

    <div class="mt-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <router-link
          v-for="layout in LAYOUT_CONFIGS"
          :key="layout.path"
          :to="layout.path"
          class="block"
        >
          <div class="border rounded-lg p-6 shadow-sm hover:shadow-md transition cursor-pointer bg-white dark:bg-dark-400">
            <div class="text-center">
              <div class="text-3xl mx-auto mb-3" :class="[layout.icon, layout.color]" />
              <h3 class="text-lg font-semibold mb-2">
                {{ layout.title }}
              </h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">
                {{ layout.description }}
              </p>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </main>
</template>
