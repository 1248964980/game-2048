<script setup lang="ts">
import * as assets from '~/components/Home/assets';
const promptsArr = [
  {
    id: 1,
    title: 'ChatGPT',
    route: 'chatgpt',
    desc: 'ChatGPT offers advanced conversational AI, providing users with intelligent, responsive, and engaging interactions for a wide range of applications, from customer support to creative writing assistance.',
    img: assets.imgRectangle4273,
    tag: assets.imgArrowRight_blue,
  },
  {
    id: 2,
    title: 'Gemini',
    route: 'gemini',
    desc: 'Google Gemini combines cutting-edge security with intuitive design, offering a seamless experience that empowers users to buy, sell, and manage digital assets with confidence.',
    img: assets.imgRectangle4274,
    tag: assets.imgArrowRight_blue,
  },
  {
    id: 3,
    title: 'Midjourney',
    route: 'midjourney',
    desc: 'Midjourney harnesses the power of AI to transform your creative visions into stunning visual art, enabling artists and creators to explore new dimensions of imagination effortlessly.',
    img: assets.imgRectangle4275,
    tag: assets.imgArrowRight_blue,
  },
  {
    id: 4,
    title: 'Stable Diffusion',
    route: 'stable-diffusion',
    desc: 'Stable Diffusion delivers state-of-the-art AI-driven image generation, allowing users to create high-quality, customizable visuals with ease, perfect for creative projects and professional use.',
    img: assets.imgRectangle4276,
    tag: assets.imgArrowRight_blue,
  },
];

// 处理卡片点击
const handleCardClick = (route: string) => {
  navigateTo(`/${route}`);
};
</script>

<template>
  <div class="bg-gradient-to-b content-stretch flex flex-col from-black gap-[24px] items-center px-0 relative shrink-0 to-[rgba(0,0,0,0)] w-full">
    <div class="content-stretch flex gap-[12px] items-center py-0 relative shrink-0 w-full">
      <div class="h-[17px] relative shrink-0 w-[16px]">
        <img alt="" class="block max-w-none size-full" :src="assets.imgIcon5" />
      </div>
      <p class="capitalize font-bold leading-[28px] relative shrink-0 text-[#7876ff] text-[20px] md:text-[20px]">
        AI Prompts
      </p>
    </div>

    <div class="content-start flex flex-wrap gap-[24px] items-start justify-center md:justify-between py-0 relative shrink-0 w-full">
      <!-- container padding follows Figma: larger horizontal padding on wide screens -->
      <div class="content-start flex flex-wrap gap-[24px] items-start justify-center md:justify-between py-0 relative shrink-0 w-full px-[0px] md:px-[0px]">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full justify-between">
          
          <!-- PC端 -->
          <div v-for="item in promptsArr" :key="item.id" class="hidden md:block bg-gradient-to-b border border-[rgba(120,118,255,0.1)] from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)] p-[40px] rounded-[20px] w-full relative overflow-hidden group cursor-pointer" @click="handleCardClick(item.route)">
            <div class="flex gap-[24px] items-start">
              <div class="relative shrink-0 size-[100px]">
                <img :src="item.img" class="block max-w-none size-full" alt="" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between w-full">
                  <h3 class="text-white text-[28px] font-black leading-[28px] truncate">{{ item.title }}</h3>
                  <img :src="item.tag" class="w-[28px] h-[28px] tag-img" alt="" />
                </div>
                <p class="text-white opacity-50 text-[12px] mt-2 leading-[20px]">
                  {{ item.desc }}
                </p>
              </div>
            </div>
            <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0_rgba(120,118,255,0.36)]" />
          </div>


          <!-- 移动端 -->
          <div v-for="item in promptsArr" :key="item.id" class="md:hidden bg-gradient-to-b border border-[rgba(120,118,255,0.1)] from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)] p-[24px] rounded-[20px] w-full relative overflow-hidden group cursor-pointer" @click="handleCardClick(item.route)">
            <div class="flex flex-col gap-[20px] items-start">
              <div class="flex gap-[20px] items-center w-full">
                <div class="bg-white overflow-clip relative rounded-[20px] shrink-0 size-[100px]">
                  <div class="absolute inset-[14%]">
                    <img :src="item.img" class="block max-w-none size-full" alt="" />
                  </div>
                </div>
                <div class="basis-0 content-stretch flex flex-col gap-[12px] grow items-start min-h-px min-w-px relative shrink-0">
                  <div class="flex items-start justify-between w-full flex-col gap-[12px]">
                    <h3 class=" font-black leading-[28px] min-w-full relative shrink-0 text-[28px] text-white truncate whitespace-normal">
                      {{ item.title }}
                    </h3>
                    <img :src="item.tag" class="relative shrink-0 size-[28px] w-[28px] h-[28px] tag-img" alt="" />
                  </div>
                </div>
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p class="font-['Lexend:Regular',sans-serif] font-normal leading-[20px] opacity-50 relative shrink-0 text-[12px] text-white w-full">
                  {{ item.desc }}
                </p>
              </div>
            </div>
            <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0_rgba(120,118,255,0.36)]" />
          </div>
        </div>


        


      </div>
    </div>
  </div>
</template>

<style scoped>
.tag-img {
  transition: filter .18s ease;
}
.group:hover .tag-img {
  filter: brightness(0) invert(1);
}
</style>


