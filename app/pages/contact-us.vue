<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us',
  description: 'Contact the Suika Game Online team for support, feedback, business inquiries, or copyright concerns. We\'re here to help improve your Watermelon Game experience.',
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
        <span class="text-orange-500 font-medium">Contact Us</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Contact Us</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p class="text-lg">
            Welcome to <strong>suikagame.me</strong>, your online destination for playing Suika Game – Watermelon Game in English.
          </p>

          <p>
            If you have any questions, feedback, technical issues, or business inquiries, feel free to contact us. We value your suggestions and are always working to improve the gaming experience.
          </p>

          <div class="bg-orange-50 rounded-xl p-6 mt-8">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">📧 General Inquiries</h2>
            <p class="text-gray-700 mb-2">
              For general questions or website support:
            </p>
            <p class="text-lg">
              <strong>Email:</strong> <a href="mailto:support@suikagame.me" class="text-orange-600 hover:text-orange-700 underline">support@suikagame.me</a>
            </p>
            <p class="text-gray-500 text-sm mt-4">
              We aim to respond within 48 hours.
            </p>
          </div>

          <p class="text-gray-600 mt-8">
            Thank you for visiting suikagame.me and enjoying Suika Game online!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

