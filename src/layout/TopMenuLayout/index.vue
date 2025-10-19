<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col h-full w-full">
    <header class="h-[60px] border-b flex items-center px-4">
      <div class="flex items-center justify-between w-full">
        <div class="font-bold text-lg">
          <slot name="logo">
            Logo
          </slot>
        </div>
        <nav class="flex-1 ml-10">
          <slot name="navbar" />
        </nav>
        <div>
          <slot name="actions" />
        </div>
      </div>
    </header>
    <main class="flex-1 overflow-auto">
      <slot />
    </main>
    <footer class="h-[40px] border-t flex items-center justify-center text-sm">
      <slot name="footer">
        © 2025 Low Code Platform
      </slot>
    </footer>
  </div>
</template>
