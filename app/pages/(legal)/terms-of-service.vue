<script setup lang="ts">
useSeoMeta({
  title: 'Terms of Service',
  description: 'Read the Terms of Service for suikagame.me to understand the rules and conditions for using our Suika Game – Watermelon Game Online website.',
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
        <span class="text-orange-500 font-medium">Terms of Service</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Terms of Service</h1>
        <p class="text-gray-500 text-sm mb-8">Effective Date: January 2026</p>

        <div class="prose max-w-none text-gray-700 space-y-6">
          <p>
            By accessing and using <strong>suikagame.me</strong>, you agree to the following terms:
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Website Use</h2>
          <p>
            You agree to use this website for lawful purposes only. You may not attempt to disrupt, damage, or interfere with site functionality.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Intellectual Property</h2>
          <p>
            All content, including text, branding, and website design, belongs to suikagame.me unless otherwise stated.
          </p>
          <p class="mt-2">
            Suika Game may be a trademark or property of its respective owner. This website is an independent fan or informational platform and is not officially affiliated with the original developer.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Limitation of Liability</h2>
          <p>
            We provide the website "as is" without warranties of any kind. We are not responsible for:
          </p>
          <ul class="list-disc list-inside space-y-2 ml-4">
            <li>Temporary service interruptions</li>
            <li>Technical errors</li>
            <li>Third-party content or links</li>
          </ul>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">External Links</h2>
          <p>
            Our site may link to third-party websites. We are not responsible for their content or policies.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Continued use of the site means acceptance of updated terms.
          </p>

          <div class="bg-orange-50 rounded-xl p-6 mt-8">
            <p class="text-gray-700">
              If you have questions regarding these Terms, contact: <strong class="text-orange-600">legal@suikagame.me</strong>
            </p>
          </div>

          <!-- Disclaimer -->
          <div class="bg-gray-100 rounded-xl p-6 mt-8">
            <p class="text-gray-600 text-sm">
              <strong>Disclaimer:</strong> suikagame.me is in no way affiliated with popIn, Inc.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
