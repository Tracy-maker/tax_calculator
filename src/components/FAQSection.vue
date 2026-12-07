<template>
    <div class="space-y-4">
      <h2 class="text-lg font-semibold text-blue-700">Frequently Asked Questions</h2>
      <div class="space-y-4">
        <details class="bg-white p-4 rounded-lg shadow-md" v-for="(faq, index) in faqs" :key="index">
          <summary class="font-semibold text-gray-800 cursor-pointer">{{ faq.question }}</summary>
          <p class="mt-2 text-gray-700">{{ faq.answer }}</p>
        </details>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        faqs: [
          {
            question: 'How does the calculator estimate my tax based on different pay cycles?',
            answer: 'When you select a pay cycle (e.g., Fortnightly, Weekly), the calculator automatically converts your income to an annual estimate.'
          },
          {
            question: "Can I enter hourly or daily pay?",
            answer: "Yes. Select Hourly or Daily, then enter paid hours or days and paid weeks to estimate annual income."
          },
          {
            question: 'What financial years does this calculator cover?',
            answer: 'You can select various financial years in the calculator, each based on the tax brackets relevant to that year.'
          },
          {
            question: 'Does the calculator account for different tax residency or employment types?',
            answer: 'No. This tool uses Australian resident income tax brackets for a full income year. It does not calculate foreign resident or working holiday maker tax.'
          },
          {
            question: 'Can I view my estimated take-home pay by pay frequency?',
            answer: 'Yes. The calculator updates an estimated annual breakdown and monthly, fortnightly, weekly and yearly take-home amounts as you type.'
          },
          {
            question: 'Is my information stored or shared?',
            answer: 'Pay calculations run in your browser. Do not enter confidential personal details into the optional support form.'
          }
        ]
      }
    }
  }
  </script>
  