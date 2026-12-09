<script setup>
import { ref, computed } from 'vue'
import { estimateIncomeTax, years } from '../../domain/tax.js'
import { sumIncome, employmentTypes } from '../../domain/income.js'
import KokoProgress from './KokoProgress.vue'
import { useLocale } from '../composables/useLocale.js'
const { locale, languages, t } = useLocale()
const step = ref(1)
function requestHelp(){window.dispatchEvent(new CustomEvent('koko-help',{detail:['Explain tax residency and financial year','Explain employment and multiple jobs','Explain gross income and PAYG','Explain superannuation and Medicare','Explain eligible deductions','Explain income tax estimate'][step.value-1]}))}
const residency = ref('')
const year = ref('2026-27')
let nextId = 1
const newJob = () => ({id:nextId++,type:'',amount:'',frequency:'annual',hours:38,weeks:52})
const jobs = ref([newJob()])
const categories = [
['Home office','Eligible additional work-related running expenses; keep records of work hours and costs.'],
['Work travel','Eligible travel between workplaces; ordinary commuting is generally private.'],
['Tools and equipment','Work-use portion only; some assets must be depreciated over time.'],
['Self-education','Study sufficiently connected to your current income-earning activities.'],
['Uniform and laundry','Eligible protective, occupation-specific or approved uniform expenses.'],
['Other','Eligible gifts or tax management costs; do not count expenses twice.']]
const amounts = ref(categories.map(()=>0))
const deduction = computed(()=>amounts.value.reduce((sum,n)=>sum+Number(n||0),0))
const deductionsValid = computed(()=>amounts.value.every(n=>Number.isFinite(Number(n)) && Number(n)>=0))
const gross = computed(() => {
  if (jobs.value.some(j => !employmentTypes.includes(j.type) || j.amount === '' || (j.frequency === 'hourly' && j.hours === '') || (['hourly','weekly'].includes(j.frequency) && j.weeks === ''))) return null
  try { return sumIncome(jobs.value.map(j=>({amount:Number(j.amount),frequency:j.frequency,hours:j.frequency==='hourly'?Number(j.hours):38,weeks:['hourly','weekly'].includes(j.frequency)?Number(j.weeks):52}))) } catch { return null }
})
const estimate = computed(() => {
  if (gross.value === null || deduction.value === '') return null
  try { return estimateIncomeTax({year:year.value,residency:residency.value,gross:gross.value,deductions:Number(deduction.value)}) } catch { return null }
})
const aud = amount => new Intl.NumberFormat(locale.value,{style:'currency',currency:'AUD'}).format(amount)
const valid = computed(() => [!!residency.value, jobs.value.every(j=>employmentTypes.includes(j.type)), gross.value !== null, true, deductionsValid.value && Number.isFinite(Number(deduction.value)) && Number(deduction.value)>=0 && Number(deduction.value)<=gross.value, true][step.value-1])

</script>
<template>
  <section class="hub" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
    <h1>{{ ({en:'Your Australian tax journey',zh:'澳大利亚税务计算',vi:'Hành trình thuế tại Úc'})[locale] }}</h1>
    <div class="layout">
      <KokoProgress :step="step"/>
      <article>
        <ol><li v-for="i in 6" :key="i" :aria-current="step===i?'step':undefined">{{ t(i+3) }}</li></ol>
        <h2>{{ t(step+3) }}</h2><button type="button" @click="requestHelp">Need help? Ask Koko</button>
        <div class="fields">
          <aside class="tip" v-if="step===1">The financial year runs from 1 July to 30 June. Tax residency determines which rates apply and is not the same as visa status. If unsure, consult the ATO before relying on an estimate.</aside>
          <aside class="tip" v-if="step===2">Add each job separately, including casual and part-time work. For self-employment use net business income before personal deductions, not turnover.</aside>
          <aside class="tip" v-if="step===3">Use income before tax from your payslip or income statement, excluding employer super. Choose the matching pay frequency. For hourly work use average paid hours and weeks; for irregular work use actual annual earnings if known.</aside>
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
          <div v-if="step===4" class="tip"><h3>Other amounts that affect your finances</h3><p>Medicare levy helps fund public healthcare; exemptions or reductions may apply. HELP repayments depend on repayment income and loan status. Super is retirement savings, not ordinary take-home pay. PAYG withholding is tax already paid through your employer.</p><p>These items are not calculated here. This is an income-tax estimate, not a refund or take-home pay calculation.</p><a href="https://www.ato.gov.au/">Check current ATO rules</a></div>
          <template v-if="step===5"><aside class="tip">A deduction reduces taxable income, not tax dollar for dollar. For work expenses, generally you must have paid the cost yourself, not been reimbursed, and have records. Enter only the eligible portion; leave unknown amounts at zero until verified.</aside><label v-for="(category,i) in categories" :key="category[0]">{{category[0]}}<small>{{category[1]}}</small><input v-model="amounts[i]" type="number" min="0" step="0.01" placeholder="0"/></label><p role="status">Total estimated deductions: {{aud(deduction)}}</p><p v-if="!valid" role="alert">Enter non-negative amounts with a total no greater than your income for this simplified estimate.</p><a href="https://www.ato.gov.au/">Check deduction eligibility with the ATO</a></template>
          <div v-if="step===6"><p>Estimated annual gross income: {{ new Intl.NumberFormat(locale,{style:'currency',currency:'AUD'}).format(gross) }}</p><template v-if="estimate"><p>Taxable income: {{ aud(estimate.taxable) }}</p><p>Low income tax offset: {{ aud(estimate.lito) }}</p><p><strong>Estimated income tax: {{ aud(estimate.incomeTax) }}</strong></p><p>Full-year ordinary income only. For self-employment enter net business income before personal deductions, not turnover; do not deduct business costs twice. Excludes Medicare levy, surcharge, HELP, other offsets, superannuation and refund calculations.</p></template><p v-else>Tax calculation unavailable for this residency or income scenario. Check the ATO guidance before relying on an estimate.</p></div>
        </div>
        <div class="actions"><button :disabled="step===1" @click="step--">{{ t(2) }}</button><button :disabled="step===6 || !valid" @click="step++">{{ t(3) }}</button></div>
      </article>
    </div>
    <nav><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{ t(10) }}</a><router-link to="/about">{{ t(11) }}</router-link></nav>
  </section>
</template>
<style scoped>
.hub{background:#f5f3eb;color:#28483f;padding:clamp(1rem,4vw,3rem);border-radius:24px;max-width:1100px;margin:auto}.hub header,.actions,.hub nav{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}.hub h1{font-size:clamp(1.15rem,3vw,1.9rem);line-height:1.25;margin:1rem 0 1.5rem;white-space:nowrap;letter-spacing:clamp(.02em,.25vw,.13em);word-spacing:clamp(.04em,.6vw,.3em);text-align:center;width:100%}.layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,2fr);gap:1.5rem}.layout article{background:white;border-radius:20px;padding:1.5rem}.layout ol{display:flex;flex-wrap:wrap;gap:1rem;font-size:.85rem;list-style:none;padding:0}.layout li[aria-current]{font-weight:bold;text-decoration:underline}.hub button,.hub select{border:1px solid #557e66;border-radius:8px;padding:.6rem 1rem}.hub button{background:#28483f;color:white}.hub button:disabled{opacity:.45}.hub nav{margin-top:1.5rem}.hub a{text-decoration:underline}@media(max-width:650px){.layout{grid-template-columns:1fr}.hub h1{letter-spacing:.015em;word-spacing:normal;font-size:clamp(.95rem,4vw,1.3rem)}}
.fields{display:grid;gap:1rem;margin:1rem 0}.fields label{display:grid;gap:.5rem}.fields input{border:1px solid #8ca695;border-radius:8px;padding:.6rem;max-width:100%}.tip{background:#edf4e7;border-inline-start:3px solid #719b72;padding:1rem;border-radius:8px;line-height:1.6}.fields small{color:#53695b;line-height:1.5}.fields fieldset{border:1px solid #dce7d8;border-radius:10px;padding:1rem;display:grid;gap:.75rem}</style>
