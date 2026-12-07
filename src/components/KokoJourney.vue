<script setup>
import { ref, computed } from 'vue'
import { estimateIncomeTax, years } from '../../domain/tax.js'
import { sumIncome, employmentTypes } from '../../domain/income.js'
import KokoProgress from './KokoProgress.vue'
import { useLocale } from '../composables/useLocale.js'
const { locale, languages, t } = useLocale()
const step = ref(1)
const residency = ref('')
const year = ref('2026-27')
let nextId = 1
const newJob = () => ({id:nextId++,type:'',amount:'',frequency:'annual',hours:38,weeks:52})
const jobs = ref([newJob()])
const deduction = ref(0)
const gross = computed(() => {
  if (jobs.value.some(j => !employmentTypes.includes(j.type) || j.amount === '' || (j.frequency === 'hourly' && j.hours === '') || (['hourly','weekly'].includes(j.frequency) && j.weeks === ''))) return null
  try { return sumIncome(jobs.value.map(j=>({amount:Number(j.amount),frequency:j.frequency,hours:j.frequency==='hourly'?Number(j.hours):38,weeks:['hourly','weekly'].includes(j.frequency)?Number(j.weeks):52}))) } catch { return null }
})
const estimate = computed(() => {
  if (gross.value === null || deduction.value === '') return null
  try { return estimateIncomeTax({year:year.value,residency:residency.value,gross:gross.value,deductions:Number(deduction.value)}) } catch { return null }
})
const aud = amount => new Intl.NumberFormat(locale.value,{style:'currency',currency:'AUD'}).format(amount)
const valid = computed(() => [!!residency.value, jobs.value.every(j=>employmentTypes.includes(j.type)), gross.value !== null, true, deduction.value !== '' && Number.isFinite(Number(deduction.value)) && Number(deduction.value)>=0 && Number(deduction.value)<=gross.value, true][step.value-1])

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
        <div class="fields">
          <label v-if="step===1">Financial year<select v-model="year"><option v-for="y in years" :key="y">{{ y }}</option></select></label>
          <label v-if="step===1">Tax residency (not visa status)<select v-model="residency"><option disabled value="">Select</option><option value="resident">Australian tax resident</option><option value="foreign">Foreign resident</option><option value="whm">Working holiday maker</option><option value="unknown">Not sure</option></select></label>
          <template v-if="step===2">
            <div v-for="(job,index) in jobs" :key="job.id">
              <label>Employment {{ index+1 }}<select v-model="job.type"><option disabled value="">Select</option><option v-for="type in employmentTypes" :key="type">{{ type }}</option></select></label>
              <button v-if="jobs.length>1" @click="jobs.splice(index,1)">Remove job</button>
            </div>
            <button :disabled="jobs.length>=20" @click="jobs.push(newJob())">Add another job</button>
          </template>
          <template v-if="step===3">
            <fieldset v-for="(job,index) in jobs" :key="job.id">
              <legend>Job {{ index+1 }} — {{ job.type }}</legend>
              <label>Gross income (AUD)<input v-model="job.amount" type="number" min="0"/></label>
              <label>Frequency<select v-model="job.frequency"><option v-for="f in ['annual','monthly','fortnightly','weekly','hourly']" :key="f">{{ f }}</option></select></label>
              <label v-if="job.frequency==='hourly'">Weekly hours<input v-model="job.hours" type="number" min="0" max="168"/></label>
              <label v-if="['hourly','weekly'].includes(job.frequency)">Paid weeks<input v-model="job.weeks" type="number" min="0" max="53"/></label>
            </fieldset>
            <p v-if="gross===null" role="status">Enter valid non-negative income and working time for every job.</p>
            <p v-else>Total annual income: {{ aud(gross) }}</p>
          </template>
          <p v-if="step===4">Medicare, HELP and superannuation eligibility require further information. These amounts are not calculated in this preview.</p>
          <label v-if="step===5">Estimated eligible deductions (AUD)<input v-model="deduction" type="number" min="0" :max="gross"/></label>
          <div v-if="step===6"><p>Estimated annual gross income: {{ new Intl.NumberFormat(locale,{style:'currency',currency:'AUD'}).format(gross) }}</p><template v-if="estimate"><p>Taxable income: {{ aud(estimate.taxable) }}</p><p>Low income tax offset: {{ aud(estimate.lito) }}</p><p><strong>Estimated income tax: {{ aud(estimate.incomeTax) }}</strong></p><p>Full-year ordinary income only. For self-employment enter net business income before personal deductions, not turnover; do not deduct business costs twice. Excludes Medicare levy, surcharge, HELP, other offsets, superannuation and refund calculations.</p></template><p v-else>Tax calculation unavailable for this residency or income scenario. Check the ATO guidance before relying on an estimate.</p></div>
        </div>
        <div class="actions"><button :disabled="step===1" @click="step--">{{ t(2) }}</button><button :disabled="step===6 || !valid" @click="step++">{{ t(3) }}</button></div>
      </article>
    </div>
    <nav><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{ t(10) }}</a><router-link to="/contact">{{ t(11) }}</router-link></nav>
  </section>
</template>
<style scoped>
.hub{background:#f5f3eb;color:#28483f;padding:clamp(1rem,4vw,3rem);border-radius:24px;max-width:1100px;margin:auto}.hub header,.actions,.hub nav{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}.hub h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.1;margin:2rem 0}.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.5rem}.layout article{background:white;border-radius:20px;padding:1.5rem}.layout ol{display:flex;flex-wrap:wrap;gap:1rem;font-size:.85rem;list-style:none;padding:0}.layout li[aria-current]{font-weight:bold;text-decoration:underline}.hub button,.hub select{border:1px solid #557e66;border-radius:8px;padding:.6rem 1rem}.hub button{background:#28483f;color:white}.hub button:disabled{opacity:.45}.hub nav{margin-top:1.5rem}.hub a{text-decoration:underline}@media(max-width:650px){.layout{grid-template-columns:1fr}}
.fields{display:grid;gap:1rem;margin:1rem 0}.fields label{display:grid;gap:.5rem}.fields input{border:1px solid #8ca695;border-radius:8px;padding:.6rem;max-width:100%}</style>
