<script setup lang="ts">
useSeoMeta({
  title: 'About Us',
  description: 'Learn more about suikagame.me, your online destination for playing Suika Game – Watermelon Game in English.',
})

const appStore = useAppStore()
const { webConfig } = appStore
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-white">
    <div class="max-w-[900px] mx-auto px-4 py-8">
      <!-- Breadcrumbs -->
      <div class="flex items-center gap-2 text-sm mb-6">
        <NuxtLink to="/" class="text-gray-500 hover:text-orange-500 transition-colors">
          Home
        </NuxtLink>
        <span class="text-gray-400">/</span>
        <span class="text-orange-500 font-medium">About Us</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">About Us</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p class="text-lg">
            Welcome to <strong>suikagame.me</strong>, your online destination for playing Suika Game – Watermelon Game in English.
          </p>

          <p>
            Suika Game is a physics-based puzzle game where you have to deal with space, time, and gravity. Also known as the "Watermelon Game", it is the ultimate combination of strategy and fun with easy-to-understand rules and gameplay.
          </p>

          <p>
            Our mission is to provide players around the world with an easy and enjoyable way to play Suika Game directly in their web browser, without any downloads or installations. We believe that everyone should have access to this addictive and fun puzzle game.
          </p>

          <div class="bg-orange-50 rounded-xl p-6 mt-8">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">What We Offer</h2>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <span class="text-orange-500 text-xl">🎮</span>
                <span class="text-gray-700">Free online access to Suika Game</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-orange-500 text-xl">🌐</span>
                <span class="text-gray-700">English version for international players</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-orange-500 text-xl">📱</span>
                <span class="text-gray-700">Play on any device - desktop, tablet, or mobile</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-orange-500 text-xl">📝</span>
                <span class="text-gray-700">Guides, tips, and strategies to improve your game</span>
              </li>
            </ul>
          </div>

          <p class="mt-8">
            Whether you're a beginner just discovering the game or an experienced player looking to improve your high scores, suikagame.me is your go-to resource for everything related to Suika Game.
          </p>

          <p>
            Thank you for visiting suikagame.me. We hope you enjoy playing Suika Game as much as we enjoy providing it to you!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
