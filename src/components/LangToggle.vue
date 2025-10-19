<script setup lang="ts">
import type { LocaleKey } from '@/locales'
import { loadLanguageAsync } from '@/locales'

const { t, locale } = useI18n()
const route = useRoute()
const loading = ref(false)
const isOpen = ref(false)

// 定义语言选项（包含国旗emoji）
const languages = [
  { code: 'en-US', name: 'English', flag: '🇺🇸' },
  { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
]

async function selectLanguage(langCode: string) {
  if (locale.value !== langCode) {
    loading.value = true
    try {
      await loadLanguageAsync(langCode as LocaleKey)
    }
    finally {
      loading.value = false
      document.title = t(`route.${route.meta.key}`)
    }
  }
  isOpen.value = false
}

function toggleDropdown() {
  if (!loading.value) {
    isOpen.value = !isOpen.value
  }
}

// 点击外部关闭下拉菜单
const dropdownRef = ref()
onClickOutside(dropdownRef, () => {
  isOpen.value = false
})
</script>

<template>
  <div class="relative" :class="{ open: isOpen }">
    <button
      ref="dropdownRef"
      class="rounded-1/2 shadow-lg shadow-color p-2 text-lg"
      :disabled="loading"
      :aria-label="t('common.toggleLanguage')"
      @click="toggleDropdown"
    >
      <div v-if="!loading" class="i-tabler-language" />
      <div v-else class="i-tabler-loader-2 animate-spin" />
    </button>

    <transition name="slide-fade">
      <ul v-show="isOpen && !loading" class="absolute top-[110%] bg-secondary rounded-2 p-2 right-0 shadow-lg shadow-color flex flex-col gap-1.5">
        <li
          v-for="language in languages"
          :key="language.code"
          class="flex items-center gap-2 px-4 py-2 cursor-pointer"
          :class="{ 'text-primary': locale === language.code }"
          @click="selectLanguage(language.code)"
        >
          <span>{{ language.flag }}</span>
          <span>{{ language.name }}</span>
        </li>
      </ul>
    </transition>
  </div>
</template>
