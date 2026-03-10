<!-- 首页 home -->
<script setup lang="ts">
const appStore = useAppStore()
const { webConfig } = appStore

useSeoMeta({
  title: 'Suika Game – Watermelon Game Online',
  description: webConfig.metaDescription,
  keywords: 'Suika Game, Watermelon Game, online game, free game, puzzle game',
})


</script>

<template>
 
</template>

<style scoped>

</style>
