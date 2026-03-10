<script setup lang="ts">
import PromptCard from './PromptCard.vue';

interface PromptCardData {
  id: number;
  title: string;
  description: string;
  active?: boolean;
}

interface Props {
  cards: PromptCardData[];
  aiMode?: string; // 当前的AI模式，用于决定跳转目标
}

const props = defineProps<Props>();

const emit = defineEmits<{
  cardClick: [card: PromptCardData];
}>();

const handleCardClick = (card: PromptCardData) => {
  // 根据AI_MODE进行页面跳转
  if (props.aiMode) {
    let targetPath = '';
    const promptTitle = encodeURIComponent(card.title.toLowerCase().replace(/\s+/g, '-'));
    switch (props.aiMode) {
      case 'chatgpt':
        // ChatGPT跳转到prompts-list页面（可能是重新加载或保持当前页面）
        targetPath = `/chatgpt/${promptTitle}`;
        break;
      case 'gemini':
        // Gemini跳转到对应的prompt详情页面，使用card标题作为URL参数
        
        targetPath = `/gemini/${promptTitle}`;
        break;
      case 'midjourney':
        // Midjourney跳转到对应的prompts-list页面
        targetPath = `/midjourney/${promptTitle}`;
        break;
      case 'stable-diffusion':
        // Stable Diffusion跳转到对应的prompts-list页面
        targetPath = `/stable-diffusion/${promptTitle}`;
        break;
      default:
        // 其他情况仍然触发emit让父组件处理
        emit('cardClick', card);
        return;
    }

    // 跳转到目标页面
    navigateTo(targetPath);
  } else {
    // 如果没有提供aiMode，仍然触发emit让父组件处理
    emit('cardClick', card);
  }
};
</script>

<template>
  <div class="basis-0 flex flex-wrap gap-[24px] grow items-start min-h-px min-w-px relative">
    <PromptCard
      v-for="card in cards"
      :key="card.id"
      :id="card.id"
      :title="card.title"
      :description="card.description"
      :active="card.active"
      @click="handleCardClick"
    />
  </div>
</template>

<style scoped>
</style>
