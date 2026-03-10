<script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { useAdSystem } from '@/composables/useAdSystem'
  import { useAdTracking } from '@/composables/useAdTracking'
  
  // 获取根元素引用
  const rootElement = ref()
  
  // 初始化广告系统
  const { initAdSystem, cleanupAdSystem } = useAdSystem(rootElement)
  const { initAdTracking, cleanupAdTracking } = useAdTracking()
  
  onMounted(() => {
    // 等待 DOM 渲染完成，初始化广告系统与追踪（在客户端运行）
    initAdSystem(rootElement.value)
    initAdTracking()
  })
  
  onBeforeUnmount(() => {
    cleanupAdSystem()
    cleanupAdTracking()
  })
  </script>

<template>
  <div ref="rootElement" class="w-full" style="font-family: 'Lexend';">
    <AppHeader />
    <main class="w-full pt-header">
      <slot />
    </main>
    <AppFooter />

  </div>
</template>

<style>

</style>
