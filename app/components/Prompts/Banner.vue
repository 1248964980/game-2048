<script setup lang="ts">
import * as assets from '~/components/Home/assets';

interface Props {
  title?: string;
  description?: string;
  icon?: string;
  backgroundColor?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: 'ChatGPT Prompt',
  description: 'Free Prompt Engineering Online Course ChatGPT and Midjourney tutorials are now included.',
  icon: assets.imgIcon6,
  backgroundColor: 'rgba(16, 163, 127, 0.3)' // 默认ChatGPT绿色
});
</script>

<template>















































































































































































































































































































































































































































<!-- PC端 -->
  <div class="hidden md:flex flex-col items-start py-0 relative w-full">
    <div class="border border-[rgba(120,118,255,0.1)] border-solid flex gap-[20px] items-center p-[40px] relative rounded-[20px] w-full" :style="{ background: `linear-gradient(-90deg, ${props.backgroundColor} 0%, ${props.backgroundColor.replace('0.3', '0')} 100%)` }">
      <div class="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <div class="basis-0 flex flex-col gap-[20px] grow h-full items-start justify-center min-h-px min-w-px relative text-white">
          <p class="font-black leading-[40px] relative shrink-0 text-[40px] w-full">
            {{ title }}
          </p>
          <p class="font-['Lexend:Regular',sans-serif] font-normal leading-[24px] opacity-50 relative shrink-0 text-[13px] w-full">
            {{ description }}
          </p>
        </div>
      </div>
      <div class="relative shrink-0 size-[100px]">
        <img alt="" class="block max-w-none size-full" :src="icon" />
      </div>
      <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
    </div>
  </div>

  <!-- 移动端 -->
  <div class="md:hidden content-stretch flex flex-col items-start py-0 relative size-full">
    <div class="bg-gradient-to-t border border-[rgba(120,118,255,0.1)] border-solid content-stretch flex flex-col from-[rgba(16,163,127,0.3)] gap-[20px] items-start justify-center p-[40px] relative rounded-[20px] shrink-0 to-[rgba(16,163,127,0)] w-full" :style="{ background: `linear-gradient(180deg, ${props.backgroundColor.replace('0.3', '0')} 0%, ${props.backgroundColor} 100%)` }">
      <div class="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0 text-white w-full whitespace-pre-wrap">
        <p class="font-['Lexend:Black',sans-serif] font-black leading-[40px] relative shrink-0 text-[40px] w-full">
          {{ title }}
        </p>
        <p class="font-['Lexend:Regular',sans-serif] font-normal leading-[24px] opacity-50 relative shrink-0 text-[13px] w-full">
          {{ description }}
        </p>
      </div>
      <div class="relative shrink-0 size-[100px]">
        <img alt="" class="block max-w-none size-full" :src="icon" />
      </div>
      <div class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)]" />
    </div>
  </div>
</template>

<style scoped>
</style>
