<!-- src/views/NotFound.vue -->
<script setup lang="ts">
const { t } = useI18n()
const router = useRouter()
function goHome() {
  router.push('/')
}

function goBack() {
  router.go(-1)
}
</script>

<template>
  <div class="center w-full h-full">
    <div class="w-1/2 flex flex-col gap-4 center -mt-40">
      <h1 class="text-4xl">
        {{ t('message.notFoundPage.title') }}
      </h1>
      <h2>{{ t('message.notFoundPage.heading') }}</h2>
      <p>{{ t('message.notFoundPage.description') }}</p>
      <div class="flex items-center gap-4">
        <el-button class="link" type="primary" @click="goHome">
          {{ t('message.notFoundPage.goHome') }}
        </el-button>
        <el-button class="link" @click="goBack">
          {{ t('message.notFoundPage.goBack') }}
        </el-button>
      </div>
    </div>
  </div>
</template>
