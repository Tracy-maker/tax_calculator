<script setup>
defineProps({ step: { type: Number, required: true }, total: { type: Number, default: 6 } })
</script>
<template>
  <div class="journey" role="progressbar" :aria-valuenow="step" :aria-valuemax="total" :aria-valuemin="1" aria-label="Tax journey">
    <svg viewBox="0 0 280 600" aria-hidden="true">
      <ellipse cx="140" cy="582" rx="100" ry="12" fill="#dce5d6"/>
      <path d="M116 580 Q146 300 130 45 L153 45 Q174 300 164 580Z" fill="#92765d"/>
      <g aria-hidden="true">
        <ellipse cx="140" cy="62" rx="72" ry="44" fill="#78937a"/>
        <ellipse cx="99" cy="78" rx="46" ry="31" fill="#547b65"/>
        <ellipse cx="181" cy="75" rx="48" ry="32" fill="#668b70"/>
        <ellipse cx="140" cy="43" rx="43" ry="25" fill="#9bb49a"/>
      </g>
      <g v-for="i in total" :key="i" :transform="'translate(140 '+(545-(i-1)*91)+')'">
        <path :d="i%2?'M0 0 L-55 -15':'M0 0 L55 -15'" stroke="#92765d" stroke-width="8" stroke-linecap="round"/>
        <g :transform="'translate('+(i%2?-55:55)+' -15)'">
          <ellipse cx="0" cy="0" rx="36" ry="22" fill="#668b70"/>
          <ellipse cx="-17" cy="-13" rx="25" ry="17" fill="#91ac8d"/>
          <ellipse cx="18" cy="-9" rx="24" ry="18" fill="#547b65"/>
          <ellipse cx="0" cy="-24" rx="23" ry="15" fill="#a6bb9e"/>
        </g>
      </g>
      <g class="koala" :style="{transform: 'translate(141px,'+(545-(step-1)*91)+'px)'}">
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
.journey{background:#edf1e7;border-radius:24px;align-self:start;text-align:center;padding:1rem;color:#28483f}.journey svg{width:100%;max-height:650px}.koala{transition:transform .8s ease-in-out}@media(prefers-reduced-motion:reduce){.koala{transition:none}}
</style>
