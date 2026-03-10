<script setup lang="ts">
import { computed } from 'vue';
import * as assets from '~/components/Home/assets';

interface Props {
  tutorials?: any[];
  title?: string;
  showReadAll?: boolean;
  icon?: string;
  iconHasWhiteBg?: boolean;
  colsNum?: number;
}

const props = withDefaults(defineProps<Props>(), {
  tutorials: () => [],
  title: 'Tutorials',
  showReadAll: true,
  icon: assets.imgIcon5,
  iconHasWhiteBg: false,
  colsNum: 3
});

const { smartNavigate, getHref } = useCustomRouting()

// 处理卡片点击事件，跳转到博客页面
const handleCardClick = (tutorial: any) => {
  // 将标题转换为URL友好的格式
  const blogTitle = tutorial.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // 移除特殊字符
    .replace(/\s+/g, '-') // 替换空格为连字符
    .replace(/-+/g, '-') // 合并多个连字符
    .trim();

  // 跳转到博客页面，携带id参数
  navigateTo(`/blog/${blogTitle}?id=${tutorial.id}`);
};

// 如果没有传入tutorials，使用默认数据
const defaultTutorials = []
// const defaultTutorials = [
//   {
//     id: 1,
//     title: 'Are the provided answers completely accurate?',
//     desc: 'ChatGPT offers advanced conversational AI, providing users with intelligent, responsive, and engaging interactions for a wide range of applications.',
//     img: assets.img21516719952,
//     tagText: 'ChatGPT',
//     tagColor: '#10A37F',
//   },
//   {
//     id: 2,
//     title: 'How does it compare to traditional search?',
//     desc: 'Bing Chat integrates conversational AI to enhance search experiences, combining retrieval with natural language understanding.',
//     img: assets.img21516719952,
//     tagText: 'ChatGPT',
//     tagColor: '#10A37F',
//   },
//   {
//     id: 3,
//     title: 'What are its key features?',
//     desc: 'Claude AI excels in understanding context and providing helpful, detailed responses tailored to user needs.',
//     img: assets.img21516719952,
//     tagText: 'Gemini',
//     tagColor: '#0091FF',
//   },
//   {
//     id: 4,
//     title: 'Can it assist with content creation?',
//     desc: 'Jasper is designed specifically for marketers and writers, offering templates and AI-assisted writing tools.',
//     img: assets.img21516719952,
//     tagText: 'Gemini',
//     tagColor: '#0091FF',
//   },
//   {
//     id: 5,
//     title: 'Is it user-friendly?',
//     desc: 'Google Bard emphasizes accessibility and ease of use, making generative AI approachable for a wide audience.',
//     img: assets.img21516719952,
//     tagText: 'Midjourney',
//     tagColor: '#f59e0b',
//   },
//   {
//     id: 6,
//     title: 'What industries can benefit from it?',
//     desc: 'Copy.ai serves a wide range of industries by automating content generation and creative workflows.',
//     img: assets.img21516719952,
//     tagText: 'Midjourney',
//     tagColor: '#f59e0b',
//   },
//   {
//     id: 7,
//     title: 'How does it enhance customer service?',
//     desc: 'IBM Watson Assistant leverages machine learning to provide personalized customer interactions at scale.',
//     img: assets.img21516719952,
//     tagText: 'Stable Diffusion',
//     tagColor: '#8b5cf6',
//   },
//   {
//     id: 8,
//     title: 'What unique features does it offer?',
//     desc: 'YouChat stands out with its focus on community engagement and conversational experiences.',
//     img: assets.img21516719952,
//     tagText: 'Stable Diffusion',
//     tagColor: '#8b5cf6',
//   },
// ];

const tutorialsArr = computed(() => {
  return props.tutorials && props.tutorials.length > 0 ? props.tutorials : defaultTutorials;
});
</script>

<template>
  <div class="bg-gradient-to-b content-stretch flex flex-col from-black gap-[24px] items-center px-0 relative shrink-0 to-[rgba(0,0,0,0)] w-full">
    <div class="content-stretch flex flex-row md:flex-row items-center justify-between py-0 relative shrink-0 w-full gap-[16px] md:gap-0">
      <div class="content-stretch flex gap-[12px] items-center relative shrink-0">
        <div v-if="iconHasWhiteBg" class="bg-white overflow-clip relative rounded-[8px] shrink-0 size-[32px]">
          <div class="absolute inset-[12.5%]">
            <img alt="" class="block max-w-none size-full" :src="icon" />
          </div>
        </div>
        <div v-else class="relative shrink-0 size-[32px]">
          <img alt="" class="block max-w-none size-full" :src="icon" />
        </div>
        <p class="capitalize font-bold leading-[20px] relative shrink-0 text-[#7876ff] text-[20px] md:text-[20px] text-nowrap">
          {{ title }}
        </p>
      </div>
      <div v-if="showReadAll" class="content-stretch flex gap-[12px] items-center relative shrink-0">
        <p @click="smartNavigate('/blog')" class="cursor-pointer capitalize font-medium leading-[16px] relative shrink-0 text-[#7876ff] text-[14px] md:text-[16px] text-nowrap">
          Read All
        </p>
        <div class="relative shrink-0 size-[24px] md:size-[28px]">
          <img alt="" class="block max-w-none size-full" :src="assets.imgArrowRight_blue" />
        </div>
      </div>
    </div>
    <div class="content-start flex flex-wrap gap-[24px] items-start justify-between py-0 relative shrink-0 w-full px-0">
      <div class="grid grid-cols-1  gap-6 w-full" :class="colsNum==3 ? 'md:grid-cols-3' : 'md:grid-cols-4'">
        <div v-for="item in tutorialsArr" :key="item.id" class="rounded-[24px] overflow-hidden bg-gradient-to-b p-0 transition-transform duration-200 hover:-translate-y-1 relative cursor-pointer" @click="handleCardClick(item)">
          <!-- tag pill -->
          <div class="absolute left-[12px] top-[8px] z-10">
            <span class="text-white text-[12px] px-[10px] py-[4px] rounded-tl-[16px] rounded-br-[16px] font-medium" :style="{ backgroundColor: item.tagColor }">{{ item.tagText }}</span>
          </div>
          <img :src="item.img" :class="colsNum==3 ?'h-[180px]':'h-[180px] md:h-[128px]' " class="w-full object-cover p-[10px] rounded-[30px]" alt="" />
          <div class="p-4 bg-black h-[156px]">
            <h5 class="text-white font-black text-[16px] leading-[22px] line-clamp-2 h-[48px]">{{ item.title }}</h5>
            <p class="text-white opacity-50 text-[12px] mt-2 leading-[18px] line-clamp-2-desc h-[40px]">{{ item.desc }}</p>
          </div>
          <div class="absolute inset-0 pointer-events-none rounded-[24px] shadow-[inset_8px_-8px_24px_0_rgba(120,118,255,0.36)]"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-2-desc {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>


