<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col h-full w-full">
    <header class="h-[60px] border-b flex items-center px-4">
      <div class="flex items-center justify-between w-full">
        <div class="font-bold text-lg">
          <slot name="logo" />
        </div>
        <nav class="flex-1 ml-10">
          <slot name="navbar" />
        </nav>
        <div class="flex items-center">
          <slot name="actions" />
        </div>
      </div>
    </header>

    <div class="flex flex-nowrap flex-1 overflow-hidden">
      <aside class="w-[220px] border-r <sm:(absolute hidden)">
        <slot name="sidebar" />
      </aside>

      <main class="flex flex-col flex-1 overflow-hidden">
        <div class="min-h-[40px] border-b px-4 flex items-center">
          <slot name="breadcrumb" />
        </div>
        <div class="flex-1 overflow-auto p-4">
          <slot />
        </div>
      </main>
    </div>

    <footer class="h-[40px] border-t flex items-center px-4 text-sm text-gray-500">
      <slot name="footer" />
    </footer>
  </div>
</template>
