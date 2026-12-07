<script setup>
import KokoJourney from '../components/KokoJourney.vue'
import KokoQuiz from '../components/KokoQuiz.vue'
import KokoGuide from '../components/KokoGuide.vue'
</script>
<template>
  <div class="mx-auto max-w-6xl px-4 py-8">
    <KokoJourney />
    <KokoGuide />
    <KokoQuiz />
    <div class="text-center mt-6">
      <router-link to="/calculator" class="inline-block rounded-lg bg-green-900 px-6 py-3 text-white">Open existing tax calculator</router-link>
    </div>
  </div>
</template>
