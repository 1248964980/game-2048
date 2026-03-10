<script setup lang="ts">
import * as assets from '~/components/Home/assets';

interface BreadcrumbItem {
  label: string;
  path?: string;
  isActive?: boolean;
}

interface Props {
  items?: BreadcrumbItem[];
  autoFromRoute?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  autoFromRoute: true
});

// 获取路由实例
const route = useRoute();
const router = useRouter();

// 从路由自动生成面包屑
const generateBreadcrumbsFromRoute = () => {
  const pathSegments = route.path.split('/').filter(segment => segment);
  const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', path: '/' }];

  // 过滤掉不应该显示在面包屑中的段落
  const filteredSegments = pathSegments.filter(segment => segment !== 'prompts');

  for (let i = 0; i < filteredSegments.length; i++) {
    const segment:any = filteredSegments[i];

    // 重新构建正确的路径
    const pathUpToCurrent = '/' + pathSegments.slice(0, pathSegments.indexOf(segment) + 1).join('/');

    // 将路径段转换为可读的label
    let label = segment;
    switch (segment) {
      case 'blog':
        label = 'AI Tutorials';
        break;
      case 'chatgpt':
        label = 'ChatGPT';
        break;
      case 'gemini':
        label = 'Gemini';
        break;
      case 'midjourney':
        label = 'Midjourney';
        break;
      case 'stable-diffusion':
        label = 'Stable Diffusion';
        break;
      case 'prompts-list':
        label = 'Prompts List';
        break;
      default:
        // 其他段落保持原样，但首字母大写
        label = segment.charAt(0).toUpperCase() + segment.slice(1);
    }

    breadcrumbs.push({
      label,
      path: pathUpToCurrent,
      isActive: i === filteredSegments.length - 1
    });
  }

  return breadcrumbs;
};

// 使用自动生成的或传入的面包屑
const breadcrumbItems = computed(() => {
  if (props.autoFromRoute) {
    return generateBreadcrumbsFromRoute();
  }
  return props.items.length > 0 ? props.items : [
    { label: 'Home', path: '/' },
    { label: 'ChatGPT', path: '/prompts/chatgpt' },
    { label: 'Prompts List', isActive: true }
  ];
});

// 点击面包屑跳转
const handleBreadcrumbClick = (item: BreadcrumbItem) => {
  if (item.path && !item.isActive) {
    navigateTo(item.path);
  }
};
</script>

<template>
  <div class="flex gap-[8px] items-center py-[24px] relative w-full">
    <template v-for="(item, index) in breadcrumbItems" :key="index">
      <p
        class="capitalize font-['Lexend:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[13px] text-nowrap"
        :class="[
          'text-white',
          item.isActive ? 'font-semibold text-[#7876FF!important] cursor-default' : 'cursor-pointer hover:text-[#7876FF] transition-colors duration-200'
        ]"
        @click="handleBreadcrumbClick(item)"
      >
        {{ item.label }}
      </p>
      <div v-if="index < breadcrumbItems.length - 1" class="relative shrink-0 size-[16px]">
        <img alt="" class="block max-w-none size-full" :src="assets.imgIcon7" />
      </div>
    </template>
  </div>
</template>

<style scoped>
</style>
