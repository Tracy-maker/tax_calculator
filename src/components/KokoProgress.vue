<script setup>
defineProps({ step: { type: Number, required: true }, total: { type: Number, default: 6 } })
</script>
<template>
  <div class="journey" role="progressbar" :aria-valuenow="step" :aria-valuemax="total" :aria-valuemin="1" aria-label="Tax journey">
    <svg viewBox="0 0 240 520" aria-hidden="true">
      <ellipse cx="120" cy="502" rx="100" ry="12" fill="#dce5d6"/>
      <path d="M104 500 Q130 260 115 25 L141 25 Q158 260 146 500Z" fill="#92765d"/>
      <g v-for="i in total" :key="i" :transform="'translate(125 '+(470-(i-1)*82)+')'">
        <path :d="i%2?'M0 0 L-55 -15':'M0 0 L55 -15'" stroke="#92765d" stroke-width="8" stroke-linecap="round"/>
        <ellipse :cx="i%2?-55:55" cy="-15" rx="26" ry="12" fill="#77977e"/>
      </g>
      <g class="koala" :style="{transform: 'translate(126px,'+(470-(step-1)*82)+'px)'}">
        <ellipse cy="10" rx="19" ry="23" fill="#969e99"/>
        <circle cx="-19" cy="-20" r="13" fill="#aab2ad"/><circle cx="19" cy="-20" r="13" fill="#aab2ad"/>
        <circle cx="-19" cy="-20" r="8" fill="#dce0d9"/><circle cx="19" cy="-20" r="8" fill="#dce0d9"/>
        <ellipse cy="-10" rx="23" ry="20" fill="#b6beb8"/>
        <circle cx="-9" cy="-13" r="3" fill="#263c33"/><circle cx="9" cy="-13" r="3" fill="#263c33"/>
        <ellipse cy="-5" rx="6" ry="9" fill="#35443d"/>
        <path d="M-5 5 Q0 10 5 5" fill="none" stroke="#35443d"/>
        <ellipse cx="-15" cy="8" rx="7" ry="13" fill="#aab2ad" transform="rotate(-25 -15 8)"/>
      </g>
    </svg>
    <span>{{ step }} / {{ total }}</span>
  </div>
</template>
<style scoped>
.journey{background:#edf1e7;border-radius:24px;align-self:start;text-align:center;padding:1rem;color:#28483f}.journey svg{width:100%;max-height:520px}.koala{transition:transform .8s ease-in-out}@media(prefers-reduced-motion:reduce){.koala{transition:none}}
</style>
