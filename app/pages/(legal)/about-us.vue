<script setup lang="ts">
useSeoMeta({
  title: 'About Us',
  description: 'Game-2048.org shares the popular puzzle game 2048 online.',
  keywords: 'about us',
})

const appStore = useAppStore()
const { webConfig } = appStore
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-amber-50 to-white">
    <div class="max-w-[900px] mx-auto px-4 py-8">
      <!-- Breadcrumbs -->
      <div class="flex items-center gap-2 text-sm mb-6">
        <NuxtLink to="/" class="text-gray-500 hover:text-amber-600 transition-colors">
          Home
        </NuxtLink>
        <span class="text-gray-400">/</span>
        <span class="text-amber-600 font-medium">About Us</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">About Us</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p class="text-lg">
            Game-2048.org shares the popular puzzle game 2048 online. The site offers the classic 2048 game in an HTML5 format, allowing for smooth and responsive gameplay on various devices.
          </p>

          <p>
            The game challenges players to slide numbered tiles on a 4x4 grid, combining them to form higher numbers, with the ultimate goal of reaching the 2048 tile. The website's minimalist design ensures a focus on the game itself, providing an engaging and mentally stimulating experience for both casual and serious gamers.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
