<script setup>
import { ref } from 'vue'
import KokoProgress from './KokoProgress.vue'
import { useLocale } from '../composables/useLocale.js'
const { locale, languages, t } = useLocale()
const step = ref(1)
</script>
<template>
  <section class="hub" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
    <header><strong>Australian Tax Hub</strong><select v-model="locale" aria-label="Language"><option v-for="(name,key) in languages" :key="key" :value="key">{{ name }}</option></select></header>
    <h1>{{ t(0) }}</h1>
    <div class="layout">
      <KokoProgress :step="step"/>
      <article>
        <ol><li v-for="i in 6" :key="i" :aria-current="step===i?'step':undefined">{{ t(i+3) }}</li></ol>
        <h2>{{ t(step+3) }}</h2>
        <p>Interactive journey preview — calculation forms are not yet connected.</p>
        <div class="actions"><button :disabled="step===1" @click="step--">{{ t(2) }}</button><button :disabled="step===6" @click="step++">{{ t(3) }}</button></div>
      </article>
    </div>
    <nav><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{ t(10) }}</a><router-link to="/contact">{{ t(11) }}</router-link></nav>
  </section>
</template>
<style scoped>
.hub{background:#f5f3eb;color:#28483f;padding:clamp(1rem,4vw,3rem);border-radius:24px;max-width:1100px;margin:auto}.hub header,.actions,.hub nav{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}.hub h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.1;margin:2rem 0}.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.5rem}.layout article{background:white;border-radius:20px;padding:1.5rem}.layout ol{display:flex;flex-wrap:wrap;gap:1rem;font-size:.85rem;list-style:none;padding:0}.layout li[aria-current]{font-weight:bold;text-decoration:underline}.hub button,.hub select{border:1px solid #557e66;border-radius:8px;padding:.6rem 1rem}.hub button{background:#28483f;color:white}.hub button:disabled{opacity:.45}.hub nav{margin-top:1.5rem}.hub a{text-decoration:underline}@media(max-width:650px){.layout{grid-template-columns:1fr}}
</style>
