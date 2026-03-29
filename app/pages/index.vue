<script setup lang="ts">
const appStore = useAppStore()
const { webConfig } = appStore

useSeoMeta({
  title: 'Play 2048 Online Free – HTML5 Puzzle & Arcade Games',
  description: webConfig.metaDescription,
  keywords: '2048 online, play 2048, free HTML5 games, puzzle games',
})

const gameCategories = [
  {
    title: 'Puzzle Games',
    description: 'Play exciting HTML5 puzzle games directly in your browser. Enjoy challenges that test your logic and problem-solving skills.',
    icon: 'ep:magic-stick',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    title: 'Arcade Games',
    description: 'Fast-paced HTML5 arcade games for instant fun. Challenge your reflexes and enjoy smooth gameplay on desktop and mobile.',
    icon: 'ep:monitor',
    color: 'from-red-500 to-pink-600',
  },
  {
    title: 'Card & Board Games',
    description: 'Classic card and board games reimagined in HTML5. Play anytime without downloads, directly in your browser.',
    icon: 'ep:postcard',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Idle & Clicker Games',
    description: 'Relax and watch your progress grow with engaging HTML5 idle and clicker games. Simple to play, addictive to master.',
    icon: 'ep:timer',
    color: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Word & Trivia Games',
    description: 'Boost your brainpower with interactive HTML5 word and trivia games. Fun and educational challenges for all ages.',
    icon: 'ep:reading',
    color: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Physics & Casual Games',
    description: 'Experience physics-based challenges and casual HTML5 games that combine strategy, timing, and fun interactions.',
    icon: 'ep:basketball',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    title: 'Multiplayer & IO Games',
    description: 'Compete online in real-time HTML5 multiplayer games. Challenge friends and players worldwide without installation.',
    icon: 'ep:user',
    color: 'from-violet-500 to-purple-600',
  },
]
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-amber-50 to-white">
    <!-- Hero Section with Embedded Game -->
    <section class="w-full bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 py-8 md:py-12">
      <div class="max-w-[1200px] mx-auto px-4 md:px-6">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">
          Play 2048 Online Free – Puzzle & HTML5 Games
        </h1>
        <p class="text-gray-600 text-center max-w-3xl mx-auto mb-8 leading-relaxed">
          2048 is a highly addictive puzzle game that has captivated millions of players worldwide. Slide numbered tiles on a 4x4 grid to combine them and reach the ultimate tile – 2048! Simple to learn but challenging to master, it's perfect for both casual players and puzzle enthusiasts.
        </p>
        <!-- Embedded Game -->
        <div class="max-w-[800px] mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-amber-300 bg-white">
          <iframe
            src="https://file.yoloplay.games/games/number%20connect/index.html"
            class="w-full"
            style="height: 600px; border: none;"
            title="Play 2048 Online Free"
            allowfullscreen
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-10">
      <!-- Gameplay Mechanics -->
      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <Icon name="ep:operation" size="1.5rem" class="text-amber-500" />
          Gameplay Mechanics
        </h2>
        <div class="bg-white rounded-2xl shadow-md p-6 md:p-8">
          <p class="text-gray-700 leading-relaxed text-base md:text-lg">
            Use arrow keys on desktop or swipe on mobile to slide tiles. Combine tiles with the same number to create higher values. Plan ahead and keep your highest tile in a corner to maximize your score. Each move counts, so think strategically to avoid filling the board too quickly.
          </p>
        </div>
      </section>

      <!-- Strategies and Tips -->
      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <Icon name="ep:trophy" size="1.5rem" class="text-amber-500" />
          Strategies and Tips
        </h2>
        <div class="bg-white rounded-2xl shadow-md p-6 md:p-8">
          <p class="text-gray-700 leading-relaxed text-base md:text-lg">
            Successful play requires careful planning. Focus on building rows or columns in descending order and think two steps ahead. Small tactical moves can make the difference between a quick loss and creating the coveted 2048 tile. Remember: patience and foresight are key.
          </p>
        </div>
      </section>

      <!-- Visual and User Experience -->
      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <Icon name="ep:view" size="1.5rem" class="text-amber-500" />
          Visual and User Experience
        </h2>
        <div class="bg-white rounded-2xl shadow-md p-6 md:p-8">
          <p class="text-gray-700 leading-relaxed text-base md:text-lg">
            2048 features a minimalist design that emphasizes smooth gameplay without unnecessary distractions. Fully optimized for both desktop and mobile, the interface is simple to navigate yet offers a deep challenge that keeps players coming back.
          </p>
        </div>
      </section>

      <!-- Explore Our Game Categories -->
      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <Icon name="ep:grid" size="1.5rem" class="text-amber-500" />
          Explore Our Game Categories
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="category in gameCategories"
            :key="category.title"
            class="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100"
          >
            <div class="flex items-center gap-3 mb-3">
              <div :class="`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`">
                <Icon :name="category.icon" size="1.25rem" class="text-white" />
              </div>
              <h3 class="text-lg font-semibold text-gray-800">{{ category.title }}</h3>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed">{{ category.description }}</p>
          </div>
        </div>
      </section>

      <!-- Featured 2048 Variants -->
      <section class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <Icon name="ep:star" size="1.5rem" class="text-amber-500" />
          Featured 2048 Variants
        </h2>
        <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-md p-6 md:p-8">
          <p class="text-gray-700 leading-relaxed text-base md:text-lg">
            Try exciting 2048 variations like 2048 Cupcakes, 2048 Doge, 2048 Tetris, and more. Each variant offers a new twist on the classic puzzle, keeping the game fresh and challenging.
          </p>
        </div>
      </section>

      <!-- Conclusion -->
      <section class="mb-12">
        <div class="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <p class="leading-relaxed text-base md:text-lg">
            Whether you are a casual gamer or a puzzle enthusiast, 2048 online free offers hours of strategic fun and mental exercise. Explore hundreds of other HTML5 games on our site and enjoy endless entertainment in puzzle, arcade, card, idle, word, physics, and multiplayer categories.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
iframe {
  display: block;
}
</style>
