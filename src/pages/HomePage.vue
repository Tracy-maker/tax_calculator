<script setup>
import { pages } from '../navigation.js'
import { useLocale } from '../composables/useLocale.js'
const {locale}=useLocale()
</script>
<template><section class="mx-auto max-w-6xl px-5 py-10"><div class="rounded-3xl p-8 md:p-16" style="background:linear-gradient(120deg,#EAF4DF,#B6D6A2);color:#284E32"><div class="text-5xl mb-4">🐨</div><h1 class="text-4xl font-bold">Australian tax, made simple.</h1><p class="mt-4">Learn, calculate and grow with Koko.</p><router-link to="/calculator" class="inline-block mt-6 rounded-full bg-green-900 px-6 py-3 text-white">{{pages[1].labels[locale]}}</router-link></div><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8"><router-link v-for="p in pages.slice(1)" :key="p.path" :to="p.path" class="rounded-2xl p-6 font-semibold" :style="{background:p.a,color:'#244a36'}">{{p.labels[locale]}}</router-link></div></section></template>