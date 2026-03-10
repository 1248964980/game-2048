<script setup lang="ts">
import * as assets from '~/components/Home/assets';

// 定义组件的 props
interface Props {
  title: string;
  description: string;
}

const props = defineProps<Props>();

// 定义 emits
const emit = defineEmits<{
  copy: [text: string];
}>();

// 复制到剪贴板
const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(props.description);
    emit('copy', props.description);
    ElMessage.success('prompt copied.')
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};
</script>

<template>
  <div class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid content-stretch flex from-[rgba(120,118,255,0)] items-start relative rounded-[20px] shrink-0 to-[rgba(120,118,255,0.1)] w-full
              md:flex-row md:gap-[40px] md:p-[40px]
              flex-col gap-[32px] p-[32px]">
    <div class="content-stretch flex flex-col gap-[20px] items-start justify-center relative text-white w-full whitespace-pre-wrap">
      <p class="font-['Lexend:Black',sans-serif] font-black leading-[32px] overflow-hidden relative shrink-0 text-[28px] text-ellipsis w-full">
        {{ title }}
      </p>
      <p class="font-['Lexend:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[14px] w-full">
        {{ description }}
      </p>
    </div>
    <div class="bg-[#7876ff] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[8px] relative rounded-[100px] shrink-0 w-[100px] cursor-pointer hover:bg-[#5a5aff] transition-colors duration-200" @click="copyToClipboard">
      <div class="relative shrink-0 size-[14px]">
        <img alt="" class="block max-w-none size-full" :src="assets.imgCopy" />
      </div>
      <p class="font-['Lexend:Black',sans-serif] font-black leading-[16px] relative shrink-0 text-[14px] text-black uppercase whitespace-pre">
        Copy
      </p>
    </div>
    <div class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)]" />
  </div>
</template>

<style scoped>
</style>
