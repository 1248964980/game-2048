<script setup lang="ts">
import { ref, computed } from 'vue';

interface MenuItem {
  id: number;
  label: string;
  icon: string;
  active?: boolean;
}

interface Props {
  menus: MenuItem[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  menuClick: [menu: MenuItem];
}>();

// 使用ref来管理当前选中的菜单ID
const activeMenuId = ref<number | null>(null);

// 计算属性：更新菜单项的active状态
const updatedMenus = computed(() => {
  return props.menus.map(menu => ({
    ...menu,
    active: menu.id === activeMenuId.value
  }));
});

const handleMenuClick = (menu: MenuItem) => {
  // 使用filter找到对应的菜单项并更新active状态
  activeMenuId.value = menu.id;
  emit('menuClick', menu);
};

// 初始化时设置第一个active的菜单
if (props.menus.length > 0) {
  const initialActiveMenu = props.menus.find(menu => menu.active);
  if (initialActiveMenu) {
    activeMenuId.value = initialActiveMenu.id;
  }
}
</script>

<template>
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
</template>

<style scoped>
</style>
