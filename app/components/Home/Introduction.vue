<script setup lang="ts">
import * as assets from '~/components/Home/assets';

const cards = [
  {
    id: 1,
    title: 'How are we？',
    desc: 'We are a team of passionate AI enthusiasts dedicated to enhancing creativity and productivity through innovative AI-driven solutions. Our mission is to empower users with the tools they need to unlock their full potential.',
    img: assets.img21516720552,
  },
  {
    id: 2,
    title: 'What do we do？',
    desc: 'We provide a platform offering a wide range of AI prompts designed to inspire and assist users in generating creative content. Our tools cater to writers, artists, and professionals looking to streamline their workflow and spark new ideas.',
    img: assets.img21516720553,
  },
  {
    id: 3,
    title: 'How to use it？',
    desc: 'Using our platform is simple. Browse through our collection of AI prompts, select the ones that resonate with your needs, and integrate them into your creative process. Whether you are writing a story or brainstorming new concepts, our prompts are here to guide and inspire you.',
    img: assets.img21516720554,
  },
];
</script>

<template>
  <div class="bg-gradient-to-b content-stretch flex flex-col from-black gap-[24px] items-center relative shrink-0 to-[rgba(0,0,0,0)] w-full">
    <div class="content-stretch flex gap-[12px] items-center py-0 relative shrink-0 w-full">
      <div class="h-[17px] relative shrink-0 w-[16px]">
        <img alt="" class="block max-w-none size-full" :src="assets.imgIcon5" />
      </div>
      <p class="capitalize font-bold leading-[20px] relative shrink-0 text-[#7876ff] text-[20px] md:text-[20px] text-nowrap">
        Introduction
      </p>
    </div>

    <div class="content-stretch flex flex-wrap items-center justify-between gap-[24px] py-0 relative shrink-0 w-full px-0">
      <div v-for="card in cards" :key="card.id" class="rounded-[24px] overflow-hidden w-[344px] h-[444px] bg-gradient-to-b from-black to-[rgba(0,0,0,0.08)] border border-[rgba(120,118,255,0.06)] relative transition-transform duration-200 hover:-translate-y-1">
        <img :src="card.img" class="w-full h-[220px] object-cover" alt="" />
        <div class="p-6 bg-black h-[184px] flex flex-col justify-start">
          <h4 class="text-white font-black text-[20px] leading-[28px] mb-3">{{ card.title }}</h4>
          <p class="text-white opacity-50 text-[12px] leading-[20px]">{{ card.desc }}</p>
        </div>
        <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0_rgba(120,118,255,0.36)]" />
      </div>
    </div>
  </div>

  <!-- 移动端 -->
  <div class="md:hidden bg-gradient-to-b content-stretch flex flex-col from-black gap-[24px] items-center px-0 py-[40px] relative shrink-0 to-[rgba(0,0,0,0)] w-full">
    <div class="content-stretch flex gap-[12px] items-center px-[16px] py-0 relative shrink-0 w-full">
      <div class="h-[17px] relative shrink-0 w-[16px]">
        <img alt="" class="block max-w-none size-full" :src="assets.imgIcon5" />
      </div>
      <p class="capitalize font-['Lexend:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#7876ff] text-[20px] whitespace-pre">
        Introduction
      </p>
    </div>
    <div class="content-stretch flex flex-col gap-[16px] items-start py-0 relative shrink-0 w-full">
      <div v-for="card in cards" :key="card.id" class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid content-stretch flex flex-col from-[rgba(120,118,255,0)] gap-[16px] items-start relative rounded-[20px] shrink-0 to-[rgba(120,118,255,0.1)] w-full">
        <div class="h-[220px] overflow-clip relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full">
          <div class="[mask-position:0px_40px] [mask-repeat:no-repeat] [mask-size:344px_220px] absolute bottom-0 h-[260px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_40px] mask-size-[344px_220px] w-[344px]"
               :style="{ maskImage: `url(${assets.img21516720551})` }">
            <img alt="" class="absolute inset-0 max-w-none object-cover pointer-events-none size-full" :src="card.img" />
          </div>
          <div class="[mask-position:0px_center] [mask-repeat:no-repeat] [mask-size:344px_220px] absolute bg-[#7876ff] h-[220px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[344px_220px] mix-blend-color top-0 w-[344px]"
               :style="{ maskImage: `url(${assets.img21516720551})` }" />
        </div>
        <div class="content-stretch flex flex-col gap-[16px] items-start leading-[20px] pb-[32px] pt-0 px-[32px] relative shrink-0 text-white w-full whitespace-pre-wrap">
          <p class="font-['Lexend:Black','Noto_Sans_JP:Black',sans-serif] font-black relative shrink-0 text-[20px] w-full">
            {{ card.title }}
          </p>
          <p class="font-['Lexend:Regular',sans-serif] font-normal relative shrink-0 text-[12px] w-full">
            {{ card.desc }}
          </p>
        </div>
        <div class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)]" />
      </div>
    </div>
  </div>
</template>

