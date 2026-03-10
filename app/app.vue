<script lang="ts" setup>
/** 监听广告点击 */
useAdsClickListener()

const appStore = useAppStore()
const { webConfig } = appStore

useSeoMeta({
  title: webConfig.webTitle,
  titleTemplate: '%s' ,
  description: webConfig.metaDescription,
  keywords: webConfig.metaKeywords,
  ogTitle: webConfig.webTitle,
  ogDescription: webConfig.metaDescription,
})
</script>

<template>
  <NuxtLoadingIndicator color="var(--theme-color)" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
