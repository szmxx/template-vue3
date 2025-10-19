<script setup lang="ts">
import Anchor from './_Anchor.vue'

interface Props {
  /**
   * 面板锚点位置
   * left: 位于左侧
   * right: 位于右侧
   */
  anchor?: 'left' | 'right'
  /**
   * 面板是否展开
   */
  modelValue?: boolean
  /**
   * 面板宽度
   */
  width?: string
  /**
   * 是否可折叠
   */
  collapsible?: boolean
}

withDefaults(defineProps<Props>(), {
  anchor: 'left',
  modelValue: true,
  width: '300px',
  collapsible: true,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()
// 切换面板状态
function togglePanel(expanded: boolean) {
  emit('update:modelValue', expanded)
}
</script>

<template>
  <div class="relative h-full flex">
    <div
      class="h-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] border rounded-sm bg-default"
      :style="{ width: modelValue ? width : '0px' }"
    >
      <div :style="{ width }" class="h-full">
        <div
          class="h-full transition-opacity duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-y-auto"
          :class="{
            'opacity-100': modelValue,
            'opacity-0': !modelValue && collapsible,
          }"
        >
          <slot />
        </div>
      </div>
    </div>

    <Anchor
      v-if="collapsible"
      class="top-1/2 -translate-y-1/2"
      :position="anchor"
      :expanded="modelValue"
      @toggle="togglePanel"
    />
  </div>
</template>
