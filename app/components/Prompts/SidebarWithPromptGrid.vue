<script setup lang="ts">
import { ref, computed, reactive, onMounted, watch } from 'vue';
import PromptCard from './PromptCard.vue';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

interface PromptCardData {
  id: number;
  title: string;
  description: string;
  active?: boolean;
}

interface Props {
  menus: MenuItem[];
  cards: PromptCardData[];
  aiMode?: string; // 当前的AI模式，用于决定跳转目标
  allPromptData?: any[]; // 所有prompt数据，用于移动端获取每个分类的数据
}

const props = defineProps<Props>();

const emit = defineEmits<{
  menuClick: [menu: MenuItem];
  cardClick: [card: PromptCardData];
}>();

// 使用ref来管理当前选中的菜单ID
const activeMenuId = ref<string | null>(null);

// 组件挂载时添加调试
onMounted(() => {
  console.log('SidebarWithPromptGrid mounted, allPromptData:', props.allPromptData);
});

// 计算属性：更新菜单项的active状态
const updatedMenus = computed(() => {
  return props.menus.map(menu => ({
    ...menu,
    active: menu.id === activeMenuId.value
  }));
});

// 存储每个分类的卡片数据
const categoryCardsData = reactive<{ [key: string]: PromptCardData[] }>({});

// 为每个分类加载完整的数据
const loadCardsForCategory = async (classification: string) => {
  try {
    // 找到该分类对应的第一个项目ID，用于API调用
    const categoryItem = props.allPromptData?.find((item: any) => item.classification.trim() === classification);
    if (!categoryItem) return;

    const filteredPrompts = await request.get('/prompt/selectPromptList', { query: { classification, id: categoryItem.id } });

    categoryCardsData[classification] = filteredPrompts.map((item: any) => ({
      id: item.id,
      title: item.title,
      description: item.content,
      active: false
    }));
  } catch (error) {
    console.error(`Failed to load cards for category ${classification}:`, error);
    categoryCardsData[classification] = [];
  }
};

// 加载所有分类的数据
const loadAllCategoryCards = async () => {
  if (!props.allPromptData || !props.menus.length) return;

  for (const menu of props.menus) {
    await loadCardsForCategory(menu.label);
  }
};

// 组件挂载时加载数据
onMounted(async () => {
  await loadAllCategoryCards();
});

// 监听allPromptData变化，重新加载数据
watch(() => props.allPromptData, async (newData) => {
  if (newData && newData.length > 0) {
    await loadAllCategoryCards();
  }
}, { deep: true });

// 根据菜单类别获取对应的卡片
const getCardsByMenu = (menuLabel: string) => {
  return categoryCardsData[menuLabel] || [];
};

// 获取当前选中的菜单
const activeMenu = computed(() => {
  return props.menus.find(menu => menu.id === activeMenuId.value);
});


const handleMenuClick = (menu: MenuItem) => {
  // 使用filter找到对应的菜单项并更新active状态
  activeMenuId.value = menu.id;
  emit('menuClick', menu);
};

const handleCardClick = (card: PromptCardData) => {
  // 根据AI_MODE进行页面跳转
  if (props.aiMode) {
    let targetPath = '';
    const promptTitle = encodeURIComponent(card.title.toLowerCase().replace(/\s+/g, '-'));
    switch (props.aiMode) {
      case 'chatgpt':
        // ChatGPT跳转到prompts-list页面（可能是重新加载或保持当前页面）
        targetPath = `/chatgpt/${promptTitle}?id=${card.id}`;
        break;
      case 'gemini':
        // Gemini跳转到对应的prompt详情页面，使用card标题作为URL参数

        targetPath = `/gemini/${promptTitle}?id=${card.id}`;
        break;
      case 'midjourney':
        // Midjourney跳转到对应的prompts-list页面
        targetPath = `/midjourney/${promptTitle}?id=${card.id}`;
        break;
      case 'stable-diffusion':
        // Stable Diffusion跳转到对应的prompts-list页面
        targetPath = `/stable-diffusion/${promptTitle}?id=${card.id}`;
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


// 初始化时设置第一个active的菜单
const initializeActiveMenu = () => {
  if (props.menus.length > 0) {
    const initialActiveMenu = props.menus.find(menu => menu.active);
    if (initialActiveMenu) {
      activeMenuId.value = initialActiveMenu.id;
    }
  }
};

// 监听menus变化，重新初始化active菜单
watch(() => props.menus, () => {
  initializeActiveMenu();
}, { immediate: true });
</script>

<template>
  <!-- 桌面端布局 -->
  <div class="hidden md:flex gap-[24px] items-start py-0 relative w-full">
    <!-- Sidebar -->
    <div class="flex flex-col gap-[12px] items-start relative w-[252px]">
      <div
        v-for="menu in updatedMenus"
        :key="menu.id"
        class="border border-[rgba(120,118,255,0.1)] border-solid flex gap-[20px] items-center px-[24px] py-[16px] relative rounded-[20px] w-full cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-[rgba(120,118,255,0)] hover:to-[rgba(120,118,255,0.1)]"
        :class="menu.active ? 'bg-gradient-to-r from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)]' : ''"
        @click="handleMenuClick(menu)"
      >
        <div class="relative shrink-0 size-[20px]">
          <!-- 非活跃状态：显示原始图标 -->
          <img
            v-if="!menu.active"
            alt=""
            class="block max-w-none size-full transition-all duration-200"
            :src="menu.icon"
          />
          <!-- 活跃状态：使用蓝色遮罩 -->
          <div
            v-else
            class="block size-full transition-all duration-200 bg-[#7876ff] rounded-[2px]"
            :style="{
              maskImage: `url(${menu.icon})`,
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskImage: `url(${menu.icon})`,
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center'
            }"
          ></div>
        </div>
        <p
          class="basis-0 font-['Lexend:Regular',sans-serif] grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[16px]"
          :class="menu.active ? 'font-black text-[#7876ff]' : 'font-normal text-white'"
        >
          {{ menu.label }}
        </p>
        <div v-if="menu.active" class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
      </div>
    </div>

    <!-- Cards Grid -->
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
  </div>

  <!-- 移动端布局 -->
  <div class="md:hidden flex flex-col gap-[24px] items-start py-0 relative w-full">
    <!-- 每个分类的垂直布局 -->
    <div
      v-for="menu in updatedMenus"
      :key="menu.id"
      class="bg-gradient-to-b content-stretch flex flex-col from-black gap-[16px] items-start relative shrink-0 to-[rgba(0,0,0,0)] w-full"
    >
      <!-- Mobile Menu -->
      <div
        class="border border-[rgba(120,118,255,0.1)] border-solid flex gap-[20px] items-center px-[24px] py-[16px] relative rounded-[20px] w-full cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-[rgba(120,118,255,0)] hover:to-[rgba(120,118,255,0.1)]"
        :class="menu.active ? 'bg-gradient-to-r from-[rgba(120,118,255,0)] to-[rgba(120,118,255,0.1)]' : ''"
        @click="handleMenuClick(menu)"
      >
        <div class="relative shrink-0 size-[20px]">
          <!-- 非活跃状态：显示原始图标 -->
          <img
            v-if="!menu.active"
            alt=""
            class="block max-w-none size-full transition-all duration-200"
            :src="menu.icon"
          />
          <!-- 活跃状态：使用蓝色遮罩 -->
          <div
            v-else
            class="block size-full transition-all duration-200 bg-[#7876ff] rounded-[2px]"
            :style="{
              maskImage: `url(${menu.icon})`,
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskImage: `url(${menu.icon})`,
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center'
            }"
          ></div>
        </div>
        <p
          class="basis-0 font-['Lexend:Regular',sans-serif] grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[16px]"
          :class="menu.active ? 'font-black text-[#7876ff]' : 'font-normal text-white'"
        >
          {{ menu.label }}
        </p>
        <div v-if="menu.active" class="absolute inset-0 pointer-events-none shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)] rounded-[20px]" />
      </div>

      <!-- Mobile Cards for this category -->
      <div class="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
        <div
          v-for="card in getCardsByMenu(menu.label)"
          :key="card.id"
          class="bg-gradient-to-b border border-[rgba(120,118,255,0.1)] border-solid content-stretch flex flex-col from-[rgba(120,118,255,0)] gap-[12px] items-start p-[24px] relative rounded-[20px] shrink-0 to-[rgba(120,118,255,0.1)] w-full cursor-pointer"
          @click="handleCardClick(card)"
        >
          <p class="font-['Lexend:Black',sans-serif] font-black leading-[24px] overflow-hidden relative shrink-0 text-[20px] text-ellipsis text-white w-full whitespace-pre-wrap">
            {{ card.title }}
          </p>
          <p class="font-['Lexend:Regular',sans-serif] font-normal leading-[20px] opacity-50 overflow-hidden relative shrink-0 text-[12px] text-ellipsis text-white w-full whitespace-pre-wrap line-clamp-2">
            {{ card.description }}
          </p>
          <div class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_8px_-8px_24px_0px_rgba(120,118,255,0.36)]" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
