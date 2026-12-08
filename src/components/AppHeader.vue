<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useLocale } from '../composables/useLocale.js'
import { pages } from '../navigation.js'
const route=useRoute(), open=ref(false)
const {locale,languages}=useLocale()
const current=computed(()=>pages.find(p=>p.path===route.path)||pages[0])
watch(()=>route.path,()=>open.value=false)
</script>
<template>
<header class="koko-header" :style="{'--a':current.a,'--b':current.b}">
<nav aria-label="Main navigation" class="koko-nav">
<router-link to="/" class="brand">🐨 koko.<small>Tax made simple.</small></router-link>
<button class="menu" type="button" :aria-expanded="open" aria-controls="koko-links" @click="open=!open">☰ Menu</button>
<div id="koko-links" class="links" :class="{open}">
<router-link v-for="p in pages" :key="p.path" :to="p.path">{{p.labels[locale]||p.labels.en}}</router-link>
</div>
<select v-model="locale" aria-label="Language"><option v-for="(label,key) in languages" :key="key" :value="key">{{label}}</option></select>
</nav></header>
</template>
<style scoped>
.koko-header{position:sticky;top:0;z-index:50;background:linear-gradient(115deg,var(--a),var(--b));color:#244a36;box-shadow:0 2px 12px #163b2310;transition:background .3s}
.koko-nav{max-width:1280px;margin:auto;display:flex;align-items:center;gap:18px;padding:16px 24px;flex-wrap:wrap}.brand{font-size:25px;font-weight:800;line-height:1.1;text-decoration:none;color:inherit;white-space:nowrap}.brand small{display:block;font-size:11px;font-weight:500;margin-top:4px}.links{display:flex;gap:4px;flex:1;justify-content:center;flex-wrap:wrap}.links a{padding:9px 12px;border-radius:20px;font-size:14px;font-weight:600;color:inherit;text-decoration:none}.links a:hover,.links a.router-link-exact-active{background:#244a36;color:white}select,.menu{border:1px solid #244a3640;background:#ffffff80;border-radius:12px;padding:8px;color:inherit}.menu{display:none}a:focus-visible,button:focus-visible,select:focus-visible{outline:3px solid #244a36;outline-offset:3px}@media(max-width:900px){.menu{display:block;margin-inline-start:auto}.links{display:none;order:4;flex-basis:100%;justify-content:flex-start}.links.open{display:flex}.koko-nav{padding:12px 16px;gap:10px}}@media(prefers-reduced-motion:reduce){.koko-header{transition:none}}
</style>