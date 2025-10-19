<script setup lang="ts">
</script>

<template>
  <div class="flex flex-nowrap h-full w-full">
    <aside class="w-[220px] border-r <sm:(absolute hidden)">
      <slot name="sidebar">
        Sidebar
      </slot>
    </aside>
    <main class="flex flex-col flex-1">
      <header class="h-[60px] border-b flex items-center px-4">
        <slot name="header">
          Header
        </slot>
      </header>
      <div class="flex-1 overflow-auto">
        <slot />
      </div>
    </main>
    <aside class="w-[220px] border-l <sm:(absolute hidden)">
      <slot name="aside">
        Aside
      </slot>
    </aside>
  </div>
</template>
