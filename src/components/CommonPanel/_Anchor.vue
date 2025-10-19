<script setup lang="ts">
interface Props {
  /**
   * 手柄位置
   * left: 手柄位于面板左侧
   * right: 手柄位于面板右侧
   */
  position?: 'left' | 'right'
  /**
   * 面板是否展开
   */
  expanded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  position: 'left',
  expanded: true,
})

const emit = defineEmits<{
  (e: 'toggle', value: boolean): void
}>()

const handleRotation = computed(() => {
  return props.expanded ? `${props.position === 'left' ? 180 : 0}deg` : `${props.position === 'left' ? 0 : 180}deg`
})

function handleClick() {
  emit('toggle', !props.expanded)
}
</script>

<template>
  <div
    class="absolute w-6 cursor-pointer z-10 group"
    :style="{ [position]: '-16px' }"
    @click="handleClick"
  >
    <div
      class="center text-[60px] text-tertiary"
      :style="{ transform: `rotate(${handleRotation})` }"
    >
      <!-- 默认状态显示 grip 图标 -->
      <div class="i-tabler-letter-i absolute transition-all duration-200 ease-in-out opacity-100 group-hover:opacity-0" />
      <!-- 悬停状态显示箭头图标 -->
      <div class="i-tabler-chevron-compact-left absolute transition-all duration-200 ease-in-out opacity-0 group-hover:opacity-100" />
    </div>
  </div>
</template>
