<script setup lang="ts">
useSeoMeta({
  title: 'Terms of Use',
  description: 'Check the Terms of Use Overview for game-2048.org Content',
  keywords: 'Terms of Use',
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
        <span class="text-amber-600 font-medium">Terms of Use</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Terms of Use</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Purchases</h2>
          <p>
            Should you desire to buy any product or service offered through the Service ("Purchase"), you may need to provide specific details pertinent to your Purchase. This can include, but is not limited to, your credit card number, the expiry date of your credit card, your billing address, and shipping information. By submitting this information, you affirm that: (i) you have the legal entitlement to use any credit card(s) or other payment methods for any Purchase; and (ii) the details you provide are accurate, truthful, and complete. The service may utilize third-party services to facilitate payments and complete Purchases. By submitting your information, you authorize us to share this information with these third parties in line with our Privacy Policy. We retain the right to reject or annul your order at any time due to various reasons, including but not limited to: product or service availability, inaccuracies in the product or service description or pricing, errors in your order, or other justifications. We also retain the right to decline or cancel your order if fraud or any unauthorized or illegal transaction is suspected.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Availability, Errors & Inaccuracies</h2>
          <p>
            We continually update product and service offerings through the Service. There may be delays in updating information on the Service and in our advertising on other websites. Information found on the Service might contain errors or inaccuracies and may not be entirely current or complete. Products or services might be inaccurately described, mispriced, or unavailable on the Service, and we cannot guarantee the accuracy or completeness of any information found on the Service. Therefore, we reserve the right to change or update information and rectify errors, inaccuracies, or omissions at any time without prior notification.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Competitions, Giveaways & Promotions</h2>
          <p>
            Any competitions, giveaways, or other promotions ("Promotions") offered through the Service may be regulated by separate rules from these Terms & Conditions. If you participate in any Promotions, kindly review the relevant rules along with our Privacy Policy. If the rules for a Promotion conflict with these Terms and Conditions, the rules for the Promotion will prevail.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Content</h2>
          <p>
            Our Service enables you to post, link, store, share, and make available certain information, text, graphics, videos, or other materials ("Content"). You are accountable for the Content you post on or through the Service, including its legality, reliability, and appropriateness. By posting Content on or through the Service, you assert and guarantee that: (i) the Content is yours (you own it) and/or you possess the rights to use it and to grant us the rights and license as stipulated in these Terms, and (ii) the posting of your Content on or through the Service does not violate the privacy rights, publicity rights, copyrights, contract rights, or any other rights of any person or entity. We reserve the right to terminate the account of anyone found infringing on a copyright.
          </p>
          <p>
            You maintain all your rights to any Content you submit, post, or display on or through the Service, and you are responsible for safeguarding those rights. We assume no responsibility and accept no liability for Content you or any third party posts on or through the Service. However, by posting Content using the Service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service. You agree that this license includes the right for us to make your Content available to other users of the Service, who may also use your Content subject to these Terms.
          </p>
          <p>
            game-2048.org has the prerogative but not the obligation to monitor and edit all Content provided by users. Additionally, Content found on or through this Service is the property of game-2048.org or used with permission. You may not distribute, modify, transmit, reuse, download, repost, copy, or use said Content, whether in whole or in part, for commercial purposes or personal gain, without our express advance written permission.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Accounts</h2>
          <p>
            When creating an account with us, you confirm that you are over 18 years old and that the information you provide is accurate, complete, and up-to-date at all times. Inaccurate, incomplete, or outdated information may result in the immediate termination of your account on the Service. You are responsible for maintaining the confidentiality of your account and password, including restricting access to your computer and/or account. You agree to be accountable for all activities or actions under your account and/or password, whether your password is associated with our Service or a third-party service. Notify us immediately upon becoming aware of any security breach or unauthorized use of your account. You may not use a username that belongs to another person or entity or is not lawfully available for use, a name or trademark that is subject to any rights of another person or entity other than you, without proper authorization. Offensive, vulgar, or obscene usernames are prohibited. We reserve the right to refuse service, terminate accounts, remove or edit content, or cancel orders at our sole discretion.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Intellectual Property</h2>
          <p>
            The Service and its original content (excluding Content provided by users), features, and functionality remain the exclusive property of game-2048.org and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of game-2048.org.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Links to Other Websites</h2>
          <p>
            Our Service might contain links to third-party websites or services not owned or controlled by game-2048.org. game-2048.org holds no control over, and assumes no responsibility for the content, privacy policies, or practices of any third-party websites or services. We do not guarantee the offerings of these entities/individuals or their websites. You acknowledge and agree that game-2048.org shall not be liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such third-party websites or services. We strongly recommend reviewing the terms and conditions and privacy policies of any third-party websites or services you visit.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Termination</h2>
          <p>
            We reserve the right to terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, at our sole discretion, for any reason whatsoever, including but not limited to a breach of the Terms. If you wish to terminate your account, you may simply stop using the Service. All provisions of the Terms that should survive termination will do so, including, but not limited to, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Indemnification</h2>
          <p>
            You agree to defend, indemnify, and hold harmless game-2048.org and its licensees, licensors, employees, contractors, agents, officers, and directors from and against any and all claims, damages, obligations, losses, liabilities, costs, or debt, and expenses (including but not limited to attorney's fees) arising from or relating to a) your use and access of the Service, by you or any person using your account and password; b) a breach of these Terms, or c) Content posted on the Service.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Limitation of Liability</h2>
          <p>
            In no event shall game-2048.org, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of the Service.
          </p>

        </div>
      </div>
    </div>
  </div>
</template>
