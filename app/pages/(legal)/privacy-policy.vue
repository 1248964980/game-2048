<script setup lang="ts">
useSeoMeta({
  title: 'Privacy Policy',
  description: 'This page serves as a notice about our approach to gathering, utilizing, and revealing Personal Information while using our Service.',
  keywords: 'Privacy Policy',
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
        <span class="text-amber-600 font-medium">Privacy Policy</span>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Privacy Policy</h1>

        <div class="prose max-w-none text-gray-700 space-y-6">

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Introduction</h2>
          <p>
            This page serves as a notice about our approach to gathering, utilizing, and revealing Personal Information while using our Service. We commit to not using or disclosing your information to anyone, except as outlined in this Privacy Policy. Your Personal Information is leveraged for the provision and enhancement of the Service. By utilizing our Service, you explicitly agree to the collection and utilization of information according to this policy. The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Data Collection & Usage</h2>
          <p>
            When using our Service, we might request specific personally identifiable information to establish contact or identify you. This information might encompass, but is not confined to, your email address, name, phone number, and postal address ("Personal Information"). We gather this information to deliver the Service, recognize and interact with you, respond to your queries, fulfill your orders, and enhance our services.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Log Data</h2>
          <p>
            We may also gather data that your browser transmits when you access our Service ("Log Data"). This Log Data may include details such as your computer's Internet Protocol ("IP") address, browser type, browser version, the visited pages of our Service, visit time and date, time spent on pages, and other statistics. Furthermore, we might employ third-party services like Google Analytics to monitor and analyze this information to enhance the functionality of our Service. These third-party service providers have their individual privacy policies addressing the use of such information.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Cookies</h2>
          <p>
            Cookies consist of small amounts of data, potentially containing a unique anonymous identifier. They are sent to your browser from a website and stored on your device. We utilize cookies to collect information, thereby improving our services to you. You can configure your browser to decline all cookies or to alert you when a cookie is being sent. However, if you opt not to accept cookies, some features of our Service may become unavailable. We advise leaving them enabled for optimal functionality.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Service Providers</h2>
          <p>
            We may engage third-party companies or individuals to facilitate our Service, perform Service-related tasks, or aid in analyzing how our Service is utilized. These third parties have access to your Personal Information solely for specific tasks and are bound not to disclose or utilize your data for any other purpose.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Communications</h2>
          <p>
            We may utilize your Personal Information to communicate with you through newsletters, marketing materials, or other information of potential interest. You can opt out of receiving these communications by following the provided unsubscribe link or instructions in any email we send.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Compliance With Laws</h2>
          <p>
            We will disclose your Personal Information when required by law, subpoena, or when we believe such disclosure is necessary to comply with legal obligations, safeguard the security or integrity of our Service, or meet law enforcement requests.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Business Transaction</h2>
          <p>
            In scenarios involving mergers, acquisitions, or asset sales, your Personal Information may be transferred as a business asset. We will notify you before your Personal Information is transferred and becomes subject to a different Privacy Policy.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Security</h2>
          <p>
            We place great emphasis on the security of your Personal Information and maintain reasonable, commercially acceptable procedures and practices to protect it from unauthorized access, destruction, use, modification, or disclosure. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee the absolute security of the Personal Information we collect.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">International Transfer</h2>
          <p>
            Your information, including Personal Information, may be transferred to and stored on computers outside your jurisdiction. By submitting your information to us, you consent to this transfer, storage, and processing.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Links to Other Websites</h2>
          <p>
            Our Service may contain links to external websites not operated by us. We encourage you to review the Privacy Policies of any third-party sites you visit as we have no control over their content, privacy policies, or practices.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Children's Privacy</h2>
          <p>
            Access to our Service is granted only to individuals aged 18 or older. Our Service does not address anyone under the age of 13 ("Children"). We do not knowingly collect personally identifiable information from children under 13. If you're a parent or guardian and discover that your Children have provided us with Personal Information, please contact us, and we'll take steps to remove that information from our servers.
          </p>

          <h2 class="text-xl font-semibold text-gray-800 mt-8 mb-4">Changes</h2>
          <p>
            We retain the right to modify or update our Privacy Policy at any time. Your continued use of the Service after any modifications to the Privacy Policy constitute your acknowledgment of the alterations and consent to abide by the revised Privacy Policy. In case of material changes to this Privacy Policy, we will notify you through the provided email address or by prominently posting notice on our website.
          </p>

        </div>
      </div>
    </div>
  </div>
</template>
