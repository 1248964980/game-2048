<script setup lang="ts">
import * as assets from '~/components/Home/assets';

const appStore = useAppStore()
const { webConfig } = appStore
const { smartNavigate, getHref } = useCustomRouting()
const route = useRoute()

// 移动端菜单状态
const menuOpened = ref(false)

// 菜单项
const MENU_ITEMS = [
  { label: 'Home', path: '/' },
]

// 切换移动端菜单
function toggleMenu() {
  menuOpened.value = !menuOpened.value
}

// 关闭移动端菜单
function closeMenu() {
  menuOpened.value = false
}

// 点击菜单项
function handleItemClick(path: string) {
  closeMenu()
  smartNavigate(path)
}
</script>

<template>
  <header class="fixed bg-[#BC7A8A] z-[2001] w-full shadow-sm">
    <div class="h-header flex items-center justify-between px-[20px] md:px-[0px] w-full max-w-[1200px] mx-auto">
      <!-- Logo -->
      <div class="flex flex-row items-center cursor-pointer" @click="smartNavigate('/')">
        <div class="relative shrink-0 h-10 w-10">
          <img alt="Suika Game Logo" class="block max-w-none size-full object-contain rounded-full" src="/images/logo.jpeg" />
        </div>
        <p class="font-bold text-xl text-white ml-2">
          Suika Game
        </p>
      </div>

      <!-- PC 端导航 -->
      <div class="hidden md:flex gap-8 items-center">
        <NuxtLink
          v-for="item in MENU_ITEMS"
          :key="item.path"
          :to="getHref(item.path)"
          class="text-gray-600 hover:text-orange-500 font-medium transition-colors"
          :class="route.path === item.path ? 'text-white' : ''"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <!-- 移动端菜单按钮 -->
      <div
        class="md:hidden flex items-center justify-center"
        @click="toggleMenu"
      >
        <Icon
          v-if="menuOpened"
          name="local:close"
          size="1.5rem"
          class="text-gray-700"
        />
        <Icon
          v-else
          name="local:menu"
          size="1.5rem"
          class="text-gray-700"
        />
      </div>
    </div>

    <!-- 移动端菜单 -->
    <ClientOnly>
      <Teleport defer to="#__nuxt">
        <!-- 遮罩层 -->
        <div
          v-if="menuOpened"
          class="fixed inset-0 bg-black/50 z-[2000] md:hidden"
          @click="closeMenu"
        />
        <!-- 菜单内容 -->
        <Transition
          enter-active-class="transition ease-out duration-300"
          enter-from-class="translate-y-[-100%]"
          enter-to-class="translate-y-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="translate-y-0"
          leave-to-class="translate-y-[-100%]"
        >
          <div
            v-if="menuOpened"
            class="fixed left-0 right-0 top-header z-[2001] md:hidden bg-white flex flex-col shadow-lg"
          >
            <div class="flex flex-col p-4 gap-2">
              <div
                v-for="item in MENU_ITEMS"
                :key="item.path"
                class="px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg cursor-pointer font-medium transition-colors"
                @click="handleItemClick(item.path)"
              >
                {{ item.label }}
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </header>
</template>

<style scoped>
.h-header {
  height: 70px;
}
.pt-header {
  padding-top: 70px;
}
</style>
