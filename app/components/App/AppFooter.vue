<script setup lang="ts">
const appStore = useAppStore()
const { webConfig } = appStore

const handleSocialLinkClick = () => {
  const contentToCopy = window.location.href
  navigator.clipboard.writeText(contentToCopy).then(() => {
    ElMessage.success('Link copied.')
  }).catch((err) => {
    console.error('Link copy error:', err)
  })
}
</script>

<template>
  <footer class="bg-gray-800 text-white">
    <div class="max-w-[1200px] mx-auto px-[20px] md:px-[40px] py-10">
      <div class="flex flex-col md:flex-row justify-between gap-8">
        <!-- Branding & Description -->
        <div class="md:w-1/3">
          <div class="flex items-center gap-3 mb-4">
            <div class="relative shrink-0 h-10 w-10">
              <img alt="Suika Game Logo" class="block max-w-none size-full object-contain rounded-full"  src="/images/logo.jpeg" />
            </div>
            <p class="font-bold text-xl">
              Suika Game
            </p>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            {{ webConfig?.aboutUs }}
          </p>
        </div>

        <!-- Quick Links -->
        <div class="md:w-1/3">
          <h4 class="font-semibold mb-4 text-orange-400">Quick Links</h4>
          <div class="flex flex-col gap-2">
            <NuxtLink to="/" class="text-gray-400 hover:text-orange-400 transition-colors text-sm">Home</NuxtLink>
            <NuxtLink to="/about-us/" class="text-gray-400 hover:text-orange-400 transition-colors text-sm">About Us</NuxtLink>
            <NuxtLink to="/contact-us/" class="text-gray-400 hover:text-orange-400 transition-colors text-sm">Contact Us</NuxtLink>
            <NuxtLink to="/privacy-policy/" class="text-gray-400 hover:text-orange-400 transition-colors text-sm">Privacy Policy</NuxtLink>
            <NuxtLink to="/terms-of-service/" class="text-gray-400 hover:text-orange-400 transition-colors text-sm">Terms of Service</NuxtLink>
          </div>
        </div>

        <!-- Contact -->
        <div class="md:w-1/3">
          <h4 class="font-semibold mb-4 text-orange-400">Contact</h4>
          <p class="text-gray-400 text-sm mb-4">
            {{ webConfig?.webEmail }}
          </p>
          
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="bg-gray-900 py-4">
      <div class="max-w-[1200px] mx-auto px-[20px] md:px-[40px] text-center">
        <p class="text-gray-500 text-sm">
          Copyright © {{ new Date().getFullYear() }} Suika Game. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
