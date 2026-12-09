<script setup>
import {computed} from 'vue'
import {useLocale} from '../composables/useLocale.js'
const {locale}=useLocale()
const copy=computed(()=>({en:['Tax & financial education','Footer','About · Privacy · Disclaimer','Independent educational platform. General information only.'],zh:['税务与财务教育','页脚','关于 · 隐私 · 免责声明','独立教育平台，仅提供一般信息。'],vi:['Giáo dục thuế và tài chính','Chân trang','Giới thiệu · Quyền riêng tư · Miễn trừ trách nhiệm','Nền tảng giáo dục độc lập. Chỉ cung cấp thông tin chung.']}[locale.value]))
</script>
<template>
<footer class="koko-footer"><div class="inner"><div class="brand"><strong>koko.</strong><span>{{copy[0]}}</span></div><nav :aria-label="copy[1]"><router-link to="/about">{{copy[2]}}</router-link><a href="https://www.ato.gov.au/">ATO</a><a href="https://moneysmart.gov.au/">MoneySmart</a></nav><p>{{copy[3]}}</p></div></footer>
</template>
<style scoped>
.koko-footer{background:#F8F7F3;border-top:1px solid #E1DED6;color:#536477;padding:24px 20px;font-size:.82rem}.inner{max-width:1120px;margin:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}.brand{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.brand strong{font-size:1.3rem;color:#172D46;letter-spacing:-.04em}.inner nav{display:flex;flex-wrap:wrap;gap:18px}.inner a{color:inherit;text-decoration:none}.inner a:hover{text-decoration:underline}.inner a:focus-visible{outline:2px solid #80612E;outline-offset:4px}.inner p{flex-basis:100%;margin:0;color:#536477}@media(max-width:600px){.inner{align-items:flex-start;flex-direction:column;gap:12px}}
</style>