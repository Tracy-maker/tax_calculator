<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import KokoAssistant from './components/KokoAssistant.vue'
</script>
<template><div class="app-shell"><AppHeader/><main class="app-content"><router-view/></main><AppFooter/><KokoAssistant/></div></template>
<style scoped>
.app-shell{display:flex;flex-direction:column;min-height:100vh}
.app-content{flex:1;min-width:0}
</style>