<script setup lang="ts">
interface Props {
  id: number;
  title: string;
  description: string;
  active?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  active: false
});

const emit = defineEmits<{
  click: [card: Props];
}>();

const handleClick = () => {
  emit('click', props);
};
</script>

<template>
  <div
    class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid flex flex-col from-[rgba(120,118,255,0)] gap-[12px] h-[148px] items-start p-[24px] relative rounded-[20px] w-full md:w-[252px] cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    :class="active ? 'from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)]' : 'to-[rgba(120,118,255,0.1)]'"
    @click="handleClick"
  >
    <p
      class="font-black leading-[24px] relative shrink-0 text-[20px] w-full line-clamp-2 overflow-hidden transition-colors duration-200 hover:text-[#7876ff]"
      :class="active ? 'text-[#7876ff]' : 'text-white'"
    >
      {{ title }}
    </p>
    <p class="font-normal leading-[20px] opacity-50 relative shrink-0 text-[12px] text-white w-full line-clamp-2 overflow-hidden">
      {{ description }}
    </p>
    <div class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
