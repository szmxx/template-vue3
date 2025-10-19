<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'

// 获取路由实例
const route = useRoute()
const shouldKeepAlive = computed(() => route.meta.keepAlive)
</script>

<template>
  <RouterView v-slot="{ Component }">
    <transition name="slide-fade" mode="out-in">
      <keep-alive v-if="shouldKeepAlive">
        <component :is="Component" />
      </keep-alive>
      <component :is="Component" v-else />
    </transition>
  </RouterView>
</template>
