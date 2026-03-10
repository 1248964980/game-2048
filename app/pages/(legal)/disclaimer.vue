<script setup lang="ts">
useSeoMeta({
  title: 'Disclaimer',
  description: 'Read the Disclaimer for suikagame.me to understand the limitations of liability and terms of use for our Suika Game website.',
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
        <span class="text-orange-500 font-medium">Disclaimer</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Disclaimer</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p>
            The information provided on this website is for general informational purposes only. All content is provided in good faith; however, we make no representations or warranties of any kind regarding its accuracy, adequacy, validity, reliability, or completeness.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">No Professional Advice</h2>
          <p>
            The content on this site is not intended to be a substitute for professional advice. Always seek the advice of qualified professionals with any questions you may have.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">External Links</h2>
          <p>
            Our website may contain links to third-party websites. We do not endorse or assume responsibility for any content or practices of these sites. Accessing third-party websites is at your own risk.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Limitation of Liability</h2>
          <p>
            We are not liable for any losses or damages incurred in connection with the use of our site. This includes, but is not limited to, direct, indirect, incidental, punitive, and consequential damages.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Changes to Content</h2>
          <p>
            We reserve the right to modify, update, or delete any content on this site at any time without prior notice.
          </p>

          <div class="bg-gray-100 rounded-xl p-6 mt-8">
            <p class="text-gray-600 text-sm">
              <strong>Disclaimer:</strong> suikagame.me is in no way affiliated with popIn, Inc.
            </p>
          </div>

          <div class="bg-orange-50 rounded-xl p-6 mt-8">
            <p class="text-gray-700">
              If you have any questions about this disclaimer, please contact us at <strong class="text-orange-600">support@suikagame.me</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
