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

const journeyText={"j0":["Financial year","财年","Năm tài chính"],"j1":["Tax residency (not visa status)","税务居民身份（非签证身份）","Cư trú thuế (không phải visa)"],"j2":["Select","请选择","Chọn"],"j3":["Australian tax resident","澳大利亚税务居民","Cư dân thuế Úc"],"j4":["Foreign resident","非澳大利亚税务居民","Cư dân thuế nước ngoài"],"j5":["Working holiday maker","打工度假者","Người đi làm kỳ nghỉ"],"j6":["Not sure","不确定","Không chắc"],"j7":["Employment","工作","Việc làm"],"j8":["Remove job","删除工作","Xóa việc làm"],"j9":["Add another job","添加另一份工作","Thêm việc làm"],"j10":["Job","工作","Việc làm"],"j11":["Gross income (AUD)","税前收入（澳元）","Thu nhập trước thuế (AUD)"],"j12":["Frequency","发薪频率","Tần suất trả lương"],"j13":["Weekly hours","每周工时","Giờ mỗi tuần"],"j14":["Paid weeks","带薪周数","Số tuần được trả lương"],"j15":["Enter valid non-negative income and working time for every job.","请为每份工作输入有效的非负收入和工时。","Nhập thu nhập và thời gian làm việc hợp lệ, không âm."],"j16":["Total annual income:","全年总收入：","Tổng thu nhập năm:"],"j17":["Other amounts that affect your finances","其他影响财务的款项","Các khoản khác ảnh hưởng tài chính"],"j18":["Check current ATO rules","查看税务局现行规则","Xem quy định ATO hiện hành"],"j19":["Total estimated deductions:","预计抵扣总额：","Tổng khấu trừ ước tính:"],"j20":["Enter non-negative amounts with a total no greater than your income for this simplified estimate.","请输入非负金额，本简化估算的抵扣总额不得超过收入。","Nhập số tiền không âm, tổng không vượt thu nhập trong ước tính đơn giản này."],"j21":["Check deduction eligibility with the ATO","向税务局核实抵扣资格","Kiểm tra điều kiện khấu trừ với ATO"],"j22":["Estimated annual gross income:","预计全年税前收入：","Thu nhập năm trước thuế ước tính:"],"j23":["Taxable income:","应税收入：","Thu nhập chịu thuế:"],"j24":["Low income tax offset:","低收入税额抵免：","Giảm thuế thu nhập thấp:"],"j25":["Estimated income tax:","预计所得税：","Thuế thu nhập ước tính:"],"j26":["Tax calculation unavailable for this residency or income scenario. Check the ATO guidance before relying on an estimate.","此居民身份或收入情况暂不支持计算，请参考税务局指南。","Không thể tính thuế cho trường hợp này. Xem hướng dẫn ATO trước khi dựa vào ước tính."]}
const tr=key=>journeyText[key][({en:0,zh:1,vi:2})[locale.value]??0]
</script>
<template>
  <section class="hub" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
    <h1>{{ ({en:'Your Australian tax journey',zh:'澳大利亚税务计算',vi:'Hành trình thuế tại Úc'})[locale] }}</h1>
    <div class="layout">
      <KokoProgress :step="step"/>
      <article>
        <ol><li v-for="i in 6" :key="i" :aria-current="step===i?'step':undefined">{{ ({en:["Welcome","Employment","Income","Tax benefits","Deductions","Result"],zh:["欢迎","就业","收入","税务福利","抵扣","结果"],vi:["Bắt đầu","Việc làm","Thu nhập","Ưu đãi thuế","Khấu trừ","Kết quả"]})[locale][i-1] }}</li></ol>
        <div class="step-heading"><h2>{{ t(step+3) }}</h2><button class="help-button" type="button" @click="requestHelp">{{ ({en:"Need help?",zh:"需要帮助？",vi:"Cần trợ giúp?"})[locale] }}</button></div>
        <div class="fields">
          <aside class="tip" v-if="step===1">The financial year runs from 1 July to 30 June. Tax residency determines which rates apply and is not the same as visa status. If unsure, consult the ATO before relying on an estimate.</aside>
          <aside class="tip" v-if="step===2">Add each job separately, including casual and part-time work. For self-employment use net business income before personal deductions, not turnover.</aside>
          <aside class="tip" v-if="step===3">Use income before tax from your payslip or income statement, excluding employer super. Choose the matching pay frequency. For hourly work use average paid hours and weeks; for irregular work use actual annual earnings if known.</aside>
          <label v-if="step===1">{{ tr('j0') }}<select v-model="year"><option v-for="y in years" :key="y">{{ y }}</option></select></label>
          <label v-if="step===1">{{ tr('j1') }}<select v-model="residency"><option disabled value="">{{ tr('j2') }}</option><option value="resident">{{ tr('j3') }}</option><option value="foreign">{{ tr('j4') }}</option><option value="whm">{{ tr('j5') }}</option><option value="unknown">{{ tr('j6') }}</option></select></label>
          <template v-if="step===2">
            <div v-for="(job,index) in jobs" :key="job.id">
              <label>{{ tr('j7') }} {{ index+1 }}<select v-model="job.type"><option disabled value="">{{ tr('j2') }}</option><option v-for="type in employmentTypes" :key="type">{{ type }}</option></select></label>
              <button v-if="jobs.length>1" @click="jobs.splice(index,1)">{{ tr('j8') }}</button>
            </div>
            <button :disabled="jobs.length>=20" @click="jobs.push(newJob())">{{ tr('j9') }}</button>
          </template>
          <template v-if="step===3">
            <fieldset v-for="(job,index) in jobs" :key="job.id">
              <legend>{{ tr('j10') }} {{ index+1 }} — {{ job.type }}</legend>
              <label>{{ tr('j11') }}<input v-model="job.amount" type="number" min="0"/></label>
              <label>{{ tr('j12') }}<select v-model="job.frequency"><option v-for="f in ['annual','monthly','fortnightly','weekly','hourly']" :key="f">{{ f }}</option></select></label>
              <label v-if="job.frequency==='hourly'">{{ tr('j13') }}<input v-model="job.hours" type="number" min="0" max="168"/></label>
              <label v-if="['hourly','weekly'].includes(job.frequency)">{{ tr('j14') }}<input v-model="job.weeks" type="number" min="0" max="53"/></label>
            </fieldset>
            <p v-if="gross===null" role="status">{{ tr('j15') }}</p>
            <p v-else>{{ tr('j16') }}  {{ aud(gross) }}</p>
          </template>
          <div v-if="step===4" class="tip"><h3>{{ tr('j17') }}</h3><p>Medicare levy helps fund public healthcare; exemptions or reductions may apply. HELP repayments depend on repayment income and loan status. Super is retirement savings, not ordinary take-home pay. PAYG withholding is tax already paid through your employer.</p><p>These items are not calculated here. This is an income-tax estimate, not a refund or take-home pay calculation.</p><a href="https://www.ato.gov.au/">{{ tr('j18') }}</a></div>
          <template v-if="step===5"><aside class="tip">A deduction reduces taxable income, not tax dollar for dollar. For work expenses, generally you must have paid the cost yourself, not been reimbursed, and have records. Enter only the eligible portion; leave unknown amounts at zero until verified.</aside><label v-for="(category,i) in categories" :key="category[0]">{{category[0]}}<small>{{category[1]}}</small><input v-model="amounts[i]" type="number" min="0" step="0.01" placeholder="0"/></label><p role="status">{{ tr('j19') }}  {{aud(deduction)}}</p><p v-if="!valid" role="alert">{{ tr('j20') }}</p><a href="https://www.ato.gov.au/">{{ tr('j21') }}</a></template>
          <div v-if="step===6"><p>{{ tr('j22') }}  {{ new Intl.NumberFormat(locale,{style:'currency',currency:'AUD'}).format(gross) }}</p><template v-if="estimate"><p>{{ tr('j23') }}  {{ aud(estimate.taxable) }}</p><p>{{ tr('j24') }}  {{ aud(estimate.lito) }}</p><p><strong>{{ tr('j25') }}  {{ aud(estimate.incomeTax) }}</strong></p><p>Full-year ordinary income only. For self-employment enter net business income before personal deductions, not turnover; do not deduct business costs twice. Excludes Medicare levy, surcharge, HELP, other offsets, superannuation and refund calculations.</p></template><p v-else>{{ tr('j26') }}</p></div>
        </div>
        <div class="actions"><button :disabled="step===1" @click="step--">{{ t(2) }}</button><button :disabled="step===6 || !valid" @click="step++">{{ t(3) }}</button></div>
      </article>
    </div>
    <nav><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{ t(10) }}</a><router-link to="/about">{{ t(11) }}</router-link></nav>
  </section>
</template>
<style scoped>
.hub{background:#f5f3eb;color:#28483f;padding:clamp(1rem,4vw,3rem);border-radius:24px;max-width:1100px;margin:auto}.hub header,.actions,.hub nav{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}.hub h1{font-size:clamp(1.15rem,3vw,1.9rem);line-height:1.25;margin:1rem 0 1.5rem;white-space:nowrap;letter-spacing:clamp(.02em,.25vw,.13em);word-spacing:clamp(.04em,.6vw,.3em);text-align:center;width:100%}.layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,2fr);gap:1.5rem}.layout article{background:white;border-radius:20px;padding:1.5rem}.layout ol{display:flex;flex-wrap:wrap;gap:1rem;font-size:.85rem;list-style:none;padding:0}.layout li[aria-current]{font-weight:bold;text-decoration:underline}.hub button,.hub select{border:1px solid #557e66;border-radius:8px;padding:.6rem 1rem}.hub button{background:#28483f;color:white}.hub button:disabled{opacity:.45}.hub nav{margin-top:1.5rem}.hub a{text-decoration:underline}@media(max-width:650px){.layout{grid-template-columns:1fr}.hub h1{letter-spacing:.015em;word-spacing:normal;font-size:clamp(.95rem,4vw,1.3rem)}}
.fields{display:grid;gap:1rem;margin:1rem 0}.fields label{display:grid;gap:.5rem}.fields input{border:1px solid #8ca695;border-radius:8px;padding:.6rem;max-width:100%}.tip{background:#edf4e7;border-inline-start:3px solid #719b72;padding:1rem;border-radius:8px;line-height:1.6}.fields small{color:#53695b;line-height:1.5}.fields fieldset{border:1px solid #dce7d8;border-radius:10px;padding:1rem;display:grid;gap:.75rem}
.layout article{min-width:0;background:#fff;border:1px solid #e4e0d8;border-radius:16px;padding:clamp(16px,2.5vw,30px);box-shadow:0 8px 28px #172d4608;color:#172d46}
.layout ol{display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:thin;margin:0 0 24px;padding:0 0 10px;border-bottom:1px solid #e8e4dc;font-size:clamp(.65rem,1vw,.78rem)}
.layout li{flex:1 0 auto;white-space:nowrap;text-align:center;padding:8px 5px;border-radius:5px;color:#647184}
.layout li[aria-current]{background:#172d46;color:#fff;text-decoration:none;font-weight:600}
.step-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}
.step-heading h2{font-size:clamp(1.1rem,2vw,1.55rem);margin:0;line-height:1.3}
.hub .help-button{flex-shrink:0;background:#f8f6f0;color:#172d46;border:1px solid #d9c9a6;border-radius:20px;padding:7px 12px;font-size:.8rem}
.fields{gap:18px}.fields label{font-size:.9rem;font-weight:600;gap:8px}
.fields input,.fields select{box-sizing:border-box;width:100%;min-width:0;min-height:44px;border:1px solid #d5dbe0;border-radius:8px;padding:10px 12px;background:#fff;color:#172d46;font:inherit;font-weight:400}
.fields input:focus,.fields select:focus{outline:2px solid #b89b64;outline-offset:2px}
.fields .tip{background:#f8f6f0;border-inline-start:3px solid #c5ab78;color:#465568;font-size:.88rem;padding:14px 16px}
.fields fieldset{min-width:0;border-color:#e4e0d8;padding:16px}.fields small{font-weight:400;color:#647184}
.actions{border-top:1px solid #e8e4dc;padding-top:18px}.actions button{background:#172d46;border-color:#172d46;min-height:42px}.actions button:first-child{background:white;color:#172d46}
@media(max-width:650px){.layout ol{font-size:.72rem}.layout li{padding:7px 5px}.step-heading{gap:8px}}
</style>
