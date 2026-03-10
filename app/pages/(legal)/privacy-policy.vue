<script setup lang="ts">
useSeoMeta({
  title: 'Privacy Policy',
  description: 'Read the Privacy Policy of suikagame.me to understand how we collect, use, and protect your information while playing Suika Game online.',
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
        <span class="text-orange-500 font-medium">Privacy Policy</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Privacy Policy</h1>
        <p class="text-gray-500 text-sm mb-8">Effective Date: January 2026</p>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p>
            At <strong>suikagame.me</strong>, we respect your privacy and are committed to protecting your personal information.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Information We Collect</h2>
          <p>We may collect limited information such as:</p>
          <ul class="list-disc list-inside space-y-2 ml-4">
            <li>Browser type and device information</li>
            <li>Anonymous usage statistics</li>
            <li>Cookies for improving site performance</li>
          </ul>
          <p class="mt-2">We do not require user registration to play Suika Game online.</p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">How We Use Information</h2>
          <p>We use collected data to:</p>
          <ul class="list-disc list-inside space-y-2 ml-4">
            <li>Improve website performance</li>
            <li>Analyze traffic trends</li>
            <li>Enhance user experience</li>
          </ul>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Cookies</h2>
          <p>
            We may use cookies to provide a smoother browsing experience. You can disable cookies in your browser settings at any time.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Third-Party Services</h2>
          <p>
            We may use third-party tools such as analytics or advertising networks. These services may collect anonymous usage data according to their own privacy policies.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Children's Privacy</h2>
          <p>
            Our website is intended for general audiences. We do not knowingly collect personal data from children under 13.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Updates</h2>
          <p>
            We may update this Privacy Policy periodically. Changes will be posted on this page.
          </p>

          <div class="bg-orange-50 rounded-xl p-6 mt-8">
            <p class="text-gray-700">
              If you have privacy-related questions, contact: <strong class="text-orange-600">privacy@suikagame.me</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
