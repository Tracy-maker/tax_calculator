<template>
  <div class="mx-auto max-w-5xl px-4 sm:px-6">
    <header class="mb-7">
      <p class="text-xs font-semibold uppercase tracking-widest text-blue-700">Australian income tax calculator</p>
      <h1 class="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Understand your take-home pay.</h1>
      <p class="mt-2 text-slate-600">Compare pay periods and estimate Australian resident income tax. No personal details required.</p>
    </header>
    <section class="rounded-xl border border-blue-100 bg-white p-5 mb-5 space-y-3" aria-labelledby="pay-assistant">
      <h2 id="pay-assistant" class="font-bold text-blue-900">Pay scenario assistant</h2>
      <p class="text-sm text-slate-600">Try “100k per year including super” or “45 per hour excluding super”. Runs locally using the same tax rules, not a language model. Review your assumptions before using the estimate.</p>
      <label for="pay-query" class="block text-sm font-semibold">Describe one pay scenario (AUD)</label>
      <input id="pay-query" v-model="question" class="field" maxlength="200" placeholder="100k per year including super" />
      <button type="button" class="rounded-lg bg-blue-800 text-white px-4 py-2" @click="previewScenario">Preview estimate</button>
      <p v-if="assistantError" role="status" class="text-sm text-slate-700">{{assistantError}}</p>
      <div v-if="scenario && scenarioResult" class="rounded-lg bg-blue-50 p-4 space-y-2" aria-live="polite">
        <p class="font-semibold">Annual gross salary: {{money(scenarioResult.gross)}}</p>
        <p>Estimated monthly take-home: {{money(scenarioResult.monthly)}}</p>
        <p class="text-sm">Financial year {{year}} · {{scenario.cycle}} · {{scenario.includesSuper?'Package includes super; assumes ordinary eligible earnings':'Pay excludes super'}} · {{includeLevy?'Standard 2% levy included':'Medicare levy excluded'}}</p>
        <p v-if="scenario.cycle==='Hourly'||scenario.cycle==='Daily'" class="text-sm">Using {{hours}} hours/week, {{days}} days/week and {{weeks}} paid weeks. Change these in the calculator below if needed.</p>
        <p class="text-xs">Resident estimate before offsets; excludes HELP, deductions, surcharge and special super rules.</p>
        <button type="button" class="underline font-semibold text-blue-800" @click="applyScenario">Apply gross annual salary to calculator</button>
      </div>
    </section>
    <div class="grid gap-5 lg:grid-cols-2 items-start">
      <form @submit.prevent class="rounded-xl border border-blue-100 bg-white p-5 sm:p-7 space-y-5 shadow-sm" novalidate>
        <h2 class="font-bold text-xl text-blue-900">Your income</h2>
        <div><label for="year" class="block text-sm font-semibold mb-2">Financial year</label><select id="year" v-model="year" class="field"><option v-for="y in years" :key="y">{{y}}</option></select></div>
        <div><label for="cycle" class="block text-sm font-semibold mb-2">Pay frequency</label><select id="cycle" v-model="cycle" class="field"><option v-for="p in cycles" :key="p">{{p}}</option></select></div>
        <div><label for="income" class="block text-sm font-semibold mb-2">Gross {{cycle.toLowerCase()}} pay (AUD, excluding super)</label><input id="income" v-model="income" inputmode="decimal" placeholder="Enter amount" class="field" :aria-invalid="!!error" aria-describedby="income-error"/><p v-if="error" id="income-error" role="alert" class="mt-2 text-sm text-red-700">{{error}}</p></div>
        <div v-if="cycle==='Hourly'||cycle==='Daily'" class="grid grid-cols-2 gap-3">
          <div v-if="cycle==='Hourly'"><label for="hours" class="block text-sm font-semibold mb-2">Hours per week</label><input id="hours" v-model.number="hours" type="number" min="1" max="168" class="field"/></div>
          <div v-if="cycle==='Daily'"><label for="days" class="block text-sm font-semibold mb-2">Days per week</label><input id="days" v-model.number="days" type="number" min="1" max="7" class="field"/></div>
          <div><label for="weeks" class="block text-sm font-semibold mb-2">Paid weeks per year</label><input id="weeks" v-model.number="weeks" type="number" min="1" max="52" class="field"/></div>
        </div>
        <label class="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" v-model="includeLevy" class="mt-1"/> Include standard 2% Medicare levy estimate (without reductions or exemptions)</label>
        <p class="text-xs text-slate-600">Full-year Australian tax residents only. Tax offsets, HELP repayments, Medicare surcharge and deductions are not yet included.</p>
      </form>
      <section class="rounded-xl border border-blue-100 bg-blue-50 p-5 sm:p-7 space-y-4" aria-live="polite">
        <h2 class="font-bold text-xl text-blue-900">Estimated annual breakdown</h2>
        <template v-if="result">
          <div class="bg-white rounded-xl p-4"><p class="text-sm text-slate-600">Take-home estimate</p><p class="text-3xl font-bold text-blue-800">{{money(result.net)}}</p></div>
          <dl class="space-y-3"><div v-for="row in breakdown" :key="row.label" class="flex justify-between gap-4 border-b border-blue-100 pb-2"><dt class="text-slate-700">{{row.label}}</dt><dd class="font-semibold text-slate-900">{{money(row.value)}}</dd></div></dl>
          <h3 class="font-semibold text-blue-900">Take-home by pay period</h3>
          <div class="grid grid-cols-2 gap-2"><div v-for="row in periods" :key="row.label" class="rounded-lg bg-white p-3"><p class="text-xs text-slate-600">{{row.label}}</p><p class="font-bold">{{money(row.value)}}</p></div></div>
        </template>
        <p v-else class="text-slate-600">Enter a valid income to see your estimate.</p>
        <p class="text-xs text-slate-600">Super is an indicative employer contribution at the selected year's rate, assuming all pay is eligible earnings; contribution caps and exceptions are not included. This is an estimate, not tax advice or an official tax return.</p>
        <a href="https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-blue-800 underline">ATO resident income tax rates</a>
      </section>
    </div>
  </div>
</template>
<script setup>
import {ref,computed,watch} from 'vue'
import {parsePayRequest,estimateRequest} from '../data/payAssistant.js'
import {taxRates,superRates,residentIncomeTax,annualize} from '../data/taxRates.js'
const years=Object.keys(taxRates),cycles=['Yearly','Monthly','Fortnightly','Weekly','Daily','Hourly']
const year=ref(years[0]),cycle=ref('Yearly'),income=ref(''),hours=ref(38),days=ref(5),weeks=ref(52),includeLevy=ref(false)
const question=ref(''),scenario=ref(null),assistantError=ref('')
const scenarioResult=computed(()=>estimateRequest(scenario.value,{year:year.value,hours:hours.value,days:days.value,weeks:weeks.value,includeLevy:includeLevy.value}))
watch(question,()=>{scenario.value=null;assistantError.value=''})
function previewScenario(){
 const parsed=parsePayRequest(question.value)
 scenario.value=null;assistantError.value=''
 if(!parsed||parsed.superBasis==='unspecified'){assistantError.value='Enter one amount, a pay frequency and whether it includes or excludes super.';return}
 if(!estimateRequest(parsed,{year:year.value,hours:hours.value,days:days.value,weeks:weeks.value,includeLevy:includeLevy.value})){assistantError.value='This scenario is outside the supported range. Use the manual calculator or seek professional advice.';return}
 scenario.value=parsed
}
function applyScenario(){if(!scenarioResult.value)return;cycle.value='Yearly';income.value=String(scenarioResult.value.gross)}
const error=computed(()=>{
 if(income.value==='')return ''
 if(!/^\d{1,9}(\.\d{1,2})?$/.test(String(income.value).trim()))return 'Enter a non-negative amount with up to two decimal places.'
 if(annualize(Number(income.value),cycle.value,hours.value,days.value,weeks.value)===null)return 'Check hours, days and paid weeks.'
 return ''
})
const result=computed(()=>{
 if(income.value===''||error.value)return null
 const gross=annualize(Number(income.value),cycle.value,hours.value,days.value,weeks.value)
 if(gross===null)return null
 const tax=residentIncomeTax(gross,year.value),levy=includeLevy.value?gross*.02:0,superAmount=gross*superRates[year.value]
 return {gross,tax,levy,superAmount,net:gross-tax-levy}
})
const breakdown=computed(()=>result.value?[{label:'Gross salary',value:result.value.gross},{label:'Income tax before offsets',value:result.value.tax},{label:includeLevy.value?'Standard Medicare levy':'Medicare levy excluded',value:result.value.levy},{label:'Indicative employer super',value:result.value.superAmount}]:[])
const periods=computed(()=>result.value?[{label:'Monthly',value:result.value.net/12},{label:'Fortnightly',value:result.value.net/26},{label:'Weekly',value:result.value.net/52},{label:'Yearly',value:result.value.net}]:[])
const money=value=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(value)
</script>
<style scoped>
.field{width:100%;border:1px solid #b8cce5;border-radius:.6rem;background:white;padding:.7rem .85rem;color:#172554;min-height:44px}
.field:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
.field[aria-invalid="true"]{border-color:#b91c1c}
</style>
