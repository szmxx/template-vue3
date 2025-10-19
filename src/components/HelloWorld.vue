<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{
  msg: string
}>()

const { t } = useI18n()
</script>

<template>
  <div class="py-8 flex flex-col gap-4">
    <h1 class="text-4xl text-primary flex items-center gap-2">
      {{ msg }}
      <div class="i-custom-app inline-block" />
    </h1>
    <h3 class="text-lg">
      {{ t('common.toggleLanguage') }}
      <a href="https://vite.dev/" target="_blank" rel="noopener" class="text-primary hover:underline">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener" class="text-primary hover:underline">Vue 3</a>. {{ t('common.whatsNext') }}
    </h3>
  </div>
</template>
