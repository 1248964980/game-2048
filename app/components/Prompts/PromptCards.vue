<script setup lang="ts">
interface PromptCard {
  id: number;
  title: string;
  icon: string;
  active?: boolean;
  height?: string; // 可选的高度属性，如 'h-[220px]'
}

interface Props {
  cards: PromptCard[];
  breadcrumbLabel?: string; // 面包屑的label，用于决定跳转目标
}

const props = defineProps<Props>();

const emit = defineEmits<{
  cardClick: [card: PromptCard];
}>();

const handleCardClick = (card: PromptCard) => {
  // 根据面包屑label进行页面跳转
  if (props.breadcrumbLabel) {
    const { $router } = useNuxtApp();
    let targetPath = '';

    switch (props.breadcrumbLabel) {
      case 'ChatGPT':
        targetPath = '/chatgpt/prompts-list';
        break;
      case 'Gemini':
        targetPath = '/gemini/prompts-list';
        break;
      case 'Midjourney':
        targetPath = '/midjourney/prompts-list';
        break;
      case 'Stable Diffusion':
        targetPath = '/stable-diffusion/prompts-list';
        break;
      default:
        // 如果没有匹配的label，仍然触发emit让父组件处理
        console.log('No matching breadcrumb label found. Emitting cardClick event...');
        emit('cardClick', card);
        return;
    }

    // 跳转到目标页面
    navigateTo(targetPath);
  } else {
    // 如果没有提供breadcrumbLabel，仍然触发emit让父组件处理
    emit('cardClick', card);
  }
};

// 处理标题的多行显示
const formatTitle = (title: string) => {
  return title.split(' ').map((word, index) => index === 0 ? word : '\n' + word).join('');
};
</script>

<template>
  <!-- PC端 -->
  <div class="hidden md:block bg-gradient-to-b flex flex-col from-black items-center pb-[40px] pt-0 px-0 relative to-[rgba(0,0,0,0)] w-full">
    <div class="bg-gradient-to-b flex flex-col from-black items-center relative to-[rgba(0,0,0,0)] w-full">
      <div class="flex gap-[24px] items-start py-0 relative w-full">
        <!-- Cards Grid -->
        <div class="basis-0 flex flex-wrap gap-[24px] grow items-start min-h-px min-w-px relative">
          <div
            v-for="card in cards"
            :key="card.id"
            class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid flex flex-col from-[rgba(120,118,255,0)] gap-[20px] items-start p-[32px] relative rounded-[20px] w-[252px] cursor-pointer transition-all duration-200 hover:-translate-y-1"
            :class="[
              card.active ? 'from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)]' : 'to-[rgba(120,118,255,0.1)]',
              card.height || ''
            ]"
            @click="handleCardClick(card)"
          >
            <div class="relative shrink-0 size-[80px]">
              <img alt="" class="block max-w-none size-full" :src="card.icon" />
            </div>
            <div class="flex flex-col items-start relative shrink-0 w-full">
              <p
                class="font-black leading-[28px] relative shrink-0 text-[24px] w-full whitespace-normal h-[56px]"
                :class="card.active ? 'text-[#7876ff]' : 'text-white'"
              >
                {{ formatTitle(card.title) }}
              </p>
            </div>
            <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 移动端 - 一行显示2个card -->
  <div class="md:hidden bg-gradient-to-b flex flex-col from-black items-center pb-[40px] pt-0 px-0 relative to-[rgba(0,0,0,0)] w-full">
    <div class="bg-gradient-to-b flex flex-col from-black items-center relative to-[rgba(0,0,0,0)] w-full">
      <div class="py-0 relative w-full">
        <!-- Cards Grid - 移动端一行2个 -->
        <div class="grid grid-cols-2 gap-[16px] w-full">
          <div
            v-for="card in cards"
            :key="card.id"
            class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid flex flex-col from-[rgba(120,118,255,0)] gap-[12px] items-start p-[20px] relative rounded-[20px] cursor-pointer transition-all duration-200 hover:-translate-y-1"
            :class="[
              card.active ? 'from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)]' : 'to-[rgba(120,118,255,0.1)]',
            ]"
            @click="handleCardClick(card)"
          >
            <div class="relative shrink-0 size-[80px]">
              <img alt="" class="block max-w-none size-full" :src="card.icon" />
            </div>
            <div class="flex flex-col items-start relative shrink-0 w-full">
              <p
                class="font-['Lexend:Black',sans-serif] font-black leading-[24px] relative shrink-0 text-[18px] w-full whitespace-pre-wrap break-all"
                :class="card.active ? 'text-[#7876ff]' : 'text-white'"
              >
                {{ formatTitle(card.title) }}
              </p>
            </div>
            <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
