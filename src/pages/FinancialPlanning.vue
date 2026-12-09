<script setup>
import {ref,computed} from 'vue'
import {calculatePlan} from '../../domain/planning.js'
import {useLocale} from '../composables/useLocale.js'
import {planningCopy} from '../locales/planning.js'
const {locale}=useLocale()
const tr=key=>planningCopy[key]?.[locale.value]??key
const income=ref(0), essentials=ref(0), other=ref(0), target=ref(0), saved=ref(0), months=ref(12)
const plan=computed(()=>calculatePlan({income:income.value,essentials:essentials.value,other:other.value,target:target.value,saved:saved.value,months:months.value}))
const valid=computed(()=>plan.value.valid)
const balance=computed(()=>plan.value.balance)
const required=computed(()=>plan.value.required)
const spending=computed(()=>valid.value?essentials.value+other.value:0)
const denominator=computed(()=>Math.max(1,income.value,spending.value))
const remaining=computed(()=>valid.value?Math.max(0,balance.value):0)
const goalProgress=computed(()=>valid.value&&target.value>0?Math.min(100,saved.value/target.value*100):0)
const money=v=>new Intl.NumberFormat(locale.value,{style:'currency',currency:'AUD'}).format(v)
const topics=[['Emergency savings','Keep accessible savings for unexpected expenses. Consider your own living costs and income stability.'],['Debt and interest','Compare interest rates, fees and repayment obligations before borrowing.'],['Savings and term deposits','Understand interest, access restrictions and deposit protection eligibility.'],['Shares and ETFs','Market prices fluctuate. Diversification can reduce some risks but cannot guarantee returns.'],['Superannuation','Understand contributions, fees, investment options and access restrictions.']]
</script>
<template>
<section class="planning">
<p class="eyebrow">{{tr("KOKO / MONEY BASICS")}}</p>
<h1>{{tr("Plan your next chapter.")}}</h1>
<p>{{tr("Understand your after-tax income and make room for your goals.")}}</p>
<section v-if="valid" class="overview" aria-live="polite">
<div><p>{{tr("Monthly balance:")}}</p><strong :class="{deficit:balance<0}">{{money(balance)}}</strong></div>
<div><p>{{tr("Monthly spending")}}</p><strong>{{money(spending)}}</strong></div>
<div><p>{{tr("Savings needed per month")}}</p><strong>{{money(required)}}</strong></div>
<div class="allocation"><div class="allocation-bar" aria-hidden="true"><span class="essential" :style="{width:essentials/denominator*100+'%'}"></span><span class="other" :style="{width:other/denominator*100+'%'}"></span><span class="remaining" :style="{width:remaining/denominator*100+'%'}"></span></div><div class="allocation-legend"><span><i class="essential"></i>{{tr("Essential expenses")}} · {{money(essentials)}}</span><span><i class="other"></i>{{tr("Other expenses and debt repayments")}} · {{money(other)}}</span><span><i class="remaining"></i>{{tr("Available balance")}} · {{money(remaining)}}</span></div></div>
</section>
<div class="panels">
<article>
<h2>{{tr("Monthly budget")}}</h2>
<label>{{tr("After-tax income (AUD)")}}<input type="number" min="0" v-model.number="income">
</label>
<label>{{tr("Essential expenses")}}<input type="number" min="0" v-model.number="essentials">
</label>
<label>{{tr("Other expenses and debt repayments")}}<input type="number" min="0" v-model.number="other">
</label>
<p v-if="valid" class="result">{{tr("Monthly balance:")}} {{money(balance)}}</p>
</article>
<article>
<h2>{{tr("Save for a goal")}}</h2>
<p>{{tr("Travel, education, a home or another life goal.")}}</p>
<label>{{tr("Target amount (AUD)")}}<input type="number" min="0" v-model.number="target">
</label>
<label>{{tr("Already saved")}}<input type="number" min="0" v-model.number="saved">
</label>
<label>{{tr("Months to goal")}}<input type="number" min="1" step="1" v-model.number="months">
</label>
<p v-if="valid" class="result">{{money(required)}} {{tr("per month")}}</p><div v-if="valid&&target>0" class="goal-progress"><label for="goal-progress">{{tr("Goal progress")}} · {{Math.round(goalProgress)}}%</label><progress id="goal-progress" :value="goalProgress" max="100"></progress></div>
<p v-if="valid&&required>Math.max(0,balance)">{{tr("This exceeds your available monthly balance. Consider a longer timeframe or a smaller goal.")}}</p>
</article>
</div>
<p v-if="!valid" role="alert">{{tr("Enter non-negative amounts and a positive whole number of months.")}}</p>
<h2>{{tr("Australian financial essentials")}}</h2>
<details v-for="t in topics" :key="t[0]">
<summary>{{tr(t[0])}}</summary>
<p>{{tr(t[1])}}</p>
</details>
<p>
<a href="https://moneysmart.gov.au/">{{tr("Explore ASIC Moneysmart")}}</a>
</p>
<small>{{tr("General education only, not personal financial advice. No investment returns assumed. Entries are not saved by this page.")}}</small>
</section>
</template>
<style scoped>
.planning{max-width:1100px;margin:auto;padding:clamp(24px,5vw,64px);color:#172d46;line-height:1.6}.eyebrow{letter-spacing:.15em;color:#80612e;font-size:.75rem;font-weight:700}h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.1}h2{font-size:1.4rem;margin:24px 0 12px}.panels{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:28px 0}.panels article{border:1px solid #e1ded6;border-radius:12px;padding:24px;background:#f8f7f3}label{display:block;margin:14px 0}input{display:block;width:100%;padding:10px;border:1px solid #a8afb6;border-radius:6px;background:white;color:#172d46}.result{background:#172d46;color:white;padding:16px;border-radius:8px;font-weight:600}details{border-bottom:1px solid #e1ded6;padding:14px 0}summary{cursor:pointer;font-weight:600}a{text-decoration:underline}@media(max-width:700px){.panels{grid-template-columns:1fr}}

.planning{max-width:1180px;padding:clamp(16px,3vw,36px)}.planning h1{font-size:clamp(1.7rem,4vw,2.65rem);margin:8px 0}.planning h2{margin:0 0 12px;font-size:1.2rem}.overview{margin:22px 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;background:#172d46;color:#fff;padding:20px;border-radius:14px}.overview p{font-size:.8rem;color:#d7dee6;margin:0 0 5px}.overview strong{font-size:clamp(1.1rem,2.4vw,1.65rem);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.overview .deficit{color:#ffcfb8}.allocation{grid-column:1/-1}.allocation-bar{display:flex;height:12px;background:#34475c;border-radius:8px;overflow:hidden}.essential{background:#c5ab78}.other{background:#8799ad}.remaining{background:#a8c9b9}.allocation-legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:.76rem;color:#e2e8ee}.allocation-legend i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-inline-end:5px}.panels{gap:18px;margin:18px 0 26px}.panels article{background:#fff;padding:20px;min-width:0}.panels input{box-sizing:border-box;font:inherit;min-height:44px}.panels label{font-size:.88rem;font-weight:600}.goal-progress progress{width:100%;height:12px;accent-color:#80612e}.goal-progress label{margin-bottom:4px}input:focus-visible,summary:focus-visible,a:focus-visible{outline:2px solid #80612e;outline-offset:3px}@media(max-width:600px){.overview{grid-template-columns:1fr;gap:12px}.overview>div:not(.allocation){border-bottom:1px solid #465568;padding-bottom:8px}.overview strong{font-size:1.45rem}}
</style>