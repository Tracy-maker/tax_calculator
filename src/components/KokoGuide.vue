<script setup>
import {computed,ref} from 'vue'
import {useLocale} from '../composables/useLocale.js'
const {locale}=useLocale()
const en=[
 ['Getting started','Apply for a TFN if eligible and learn how myGov links to the ATO.'],
 ['Tax residency','Immigration status and tax residency are separate. Check the ATO residency tests.'],
 ['Starting work','Keep payslips and understand PAYG withholding and super contributions.'],
 ['Tax returns','Review income statements and other income before lodging your return.'],
 ['Deductions','Keep evidence of eligible work-related expenses and exclude reimbursed costs.'],
 ['Contracting','Check whether you need an ABN, GST registration or PAYG instalments.'],
 ['Leaving Australia','Check final tax obligations and whether you qualify for a departing Australia superannuation payment.']
]
const zh=[['入门','符合条件时申请税号，并了解如何将 myGov 关联至澳大利亚税务局。'],['税务居民身份','移民身份与税务居民身份不同，请查看税务局的判定规则。'],['开始工作','保留工资单，了解预扣税和养老金缴款。'],['报税','提交申报前核对收入报表及其他收入。'],['税务抵扣','保留符合条件的工作支出凭证，不包括已报销的费用。'],['承包工作','确认是否需要 ABN、GST 注册或预缴税款。'],['离开澳大利亚','确认最终税务义务及是否符合离境养老金领取条件。']]
const vi=[['Bắt đầu','Đăng ký TFN nếu đủ điều kiện và tìm hiểu cách liên kết myGov với ATO.'],['Cư trú thuế','Tình trạng nhập cư khác với tình trạng cư trú thuế. Xem các tiêu chí của ATO.'],['Bắt đầu làm việc','Giữ phiếu lương và tìm hiểu thuế khấu trừ PAYG cùng các khoản đóng góp hưu trí.'],['Khai thuế','Kiểm tra báo cáo thu nhập và các khoản thu nhập khác trước khi khai thuế.'],['Khấu trừ','Giữ chứng từ chi phí công việc đủ điều kiện và loại trừ chi phí đã được hoàn trả.'],['Làm việc theo hợp đồng','Kiểm tra yêu cầu về ABN, đăng ký GST và các khoản tạm nộp PAYG.'],['Rời Úc','Kiểm tra nghĩa vụ thuế cuối cùng và điều kiện nhận khoản hưu trí khi rời Úc.']]
const topics=computed(()=>({en,zh,vi}[locale.value]))
const labels=computed(()=>({en:['New to Australian tax?','General information, not personal tax advice.','Australian Taxation Office — official guidance'],zh:['初识澳大利亚税务','仅供一般知识学习，不构成个人税务建议。','澳大利亚税务局 — 官方指南'],vi:['Bạn mới tìm hiểu thuế Úc?','Thông tin chung, không phải tư vấn thuế cá nhân.','Cơ quan Thuế Úc — hướng dẫn chính thức']}[locale.value]))
const activeTopic=ref(0)
const topicNumber=i=>String(i+1).padStart(2,'0')
const completed=computed(()=>Object.keys(answers.value).length)
const answers=ref({})
const submitted=ref(false)
const questions=computed(()=>({
en:[['Is visa status alone enough to determine tax residency?','Yes','No','Tax residency has separate ATO tests.'],['Can you claim an expense already reimbursed by your employer?','No','Yes','Reimbursed expenses are not deductible.'],['Should you review other income as well as your salary before lodging?','Yes','No','Check all relevant assessable income.'],['Is PAYG withholding always your final tax liability?','No','Yes','Your final assessment may differ from withholding.'],['Should contractors check ABN and GST obligations?','Yes','No','Requirements depend on the business circumstances.']],
zh:[['签证身份能单独决定税务居民身份吗？','能','不能','税务居民身份有独立的税务局判定规则。'],['雇主已报销的费用可以抵扣吗？','不能','能','已报销费用不能抵扣。'],['报税前是否应核对工资之外的其他收入？','是','否','应核对所有相关应税收入。'],['PAYG预扣税一定等于最终税额吗？','否','是','最终评税结果可能与预扣税不同。'],['承包工作者是否应核实ABN和GST义务？','是','否','具体要求取决于经营情况。']],
vi:[['Chỉ tình trạng visa có quyết định cư trú thuế không?','Có','Không','ATO có tiêu chí cư trú thuế riêng.'],['Có thể khấu trừ chi phí đã được hoàn trả không?','Không','Có','Chi phí đã hoàn trả không được khấu trừ.'],['Có cần kiểm tra thu nhập khác ngoài lương trước khi khai thuế không?','Có','Không','Kiểm tra mọi khoản thu nhập chịu thuế liên quan.'],['PAYG luôn bằng nghĩa vụ thuế cuối cùng không?','Không','Có','Kết quả quyết toán có thể khác khoản khấu trừ.'],['Nhà thầu có cần kiểm tra nghĩa vụ ABN và GST không?','Có','Không','Yêu cầu phụ thuộc hoàn cảnh kinh doanh.']]
}[locale.value]))
const correct=[1,0,0,0,0]
const score=computed(()=>correct.filter((v,i)=>answers.value[i]===v).length)
const copy=computed(()=>({en:['Quick knowledge check','Five questions to test what you learned.','Check answers','Try again','Your score'],zh:['税务知识小测试','五道题检验学习成果。','查看结果','重新测试','你的得分'],vi:['Kiểm tra kiến thức','Năm câu hỏi kiểm tra kiến thức.','Xem kết quả','Thử lại','Điểm của bạn']}[locale.value]))
function reset(){answers.value={};submitted.value=false}
</script>
<template>
<section class="guide">
<div class="reading"><p class="eyebrow">KOKO / TAX GUIDE</p><h1>{{labels[0]}}</h1><p class="muted">{{labels[1]}}</p><div class="topic-list"><article v-for="(topic,i) in topics" :key="i"><button class="topic-toggle" type="button" :aria-expanded="activeTopic===i" :aria-controls="'topic-'+i" @click="activeTopic=activeTopic===i?-1:i"><span class="topic-index">{{topicNumber(i)}}</span><span>{{topic[0]}}</span><span class="chevron" aria-hidden="true">{{activeTopic===i?'−':'+'}}</span></button><div v-show="activeTopic===i" :id="'topic-'+i" class="topic-body"><p>{{topic[1]}}</p></div></article></div><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{labels[2]}}</a></div>
<aside><h2>{{copy[0]}}</h2><p class="muted">{{copy[1]}}</p><div class="quiz-progress"><progress :value="completed" :max="questions.length" :aria-label="copy[1]"></progress><span>{{completed}} / {{questions.length}}</span></div><form @submit.prevent="submitted=true"><fieldset v-for="(q,i) in questions" :key="i" :disabled="submitted"><legend>{{i+1}}. {{q[0]}}</legend><label v-for="j in 2" :key="j"><input type="radio" :name="'tax-question-'+i" :value="j-1" v-model="answers[i]" required>{{q[j]}}</label><p v-if="submitted" class="feedback">{{answers[i]===correct[i]?'✓':'✗'}} {{q[3]}}</p></fieldset><button v-if="!submitted" :disabled="Object.keys(answers).length!==questions.length">{{copy[2]}}</button><div v-else aria-live="polite"><strong>{{copy[4]}}: {{score}} / {{questions.length}}</strong><button type="button" @click="reset">{{copy[3]}}</button></div></form></aside>
</section>
</template>
<style scoped>
.guide{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,1fr);gap:28px;max-width:1180px;margin:24px auto;padding:0 16px;color:#172d46;align-items:start}.reading,aside{background:#fff;border:1px solid #e4e0d8;border-radius:12px;padding:24px}.guide h2{font-size:1.3rem;font-weight:650;margin:0 0 8px}.guide h3{font-size:1rem;font-weight:650;margin:0 0 4px}.guide article{padding:16px 0;border-bottom:1px solid #eee9e0}.guide p{font-size:.9rem;line-height:1.7;margin:0}.guide a{display:inline-block;margin-top:16px;text-decoration:underline;font-size:.85rem}.muted{color:#647184}aside{background:#faf8f3}fieldset{border:0;border-bottom:1px solid #e4e0d8;padding:12px 0;margin:0;min-width:0}legend{font-size:.88rem;font-weight:600;padding-top:12px}label{display:inline-flex;align-items:center;gap:5px;margin:5px 14px 5px 0;padding:8px 4px;min-height:32px;font-size:.9rem}input{accent-color:#172d46}button{display:block;width:100%;margin-top:14px;padding:10px;background:#172d46;color:white;border-radius:7px;border:0}button:disabled{opacity:.5}strong{display:block;margin-top:14px}.feedback{color:#465568}@media(max-width:760px){.guide{grid-template-columns:1fr;gap:14px}.reading,aside{padding:16px}}

.guide{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:20px;margin:20px auto 40px}.reading,aside{padding:clamp(16px,2.5vw,24px);box-shadow:0 8px 28px #172d4608}.eyebrow{font-size:.7rem!important;letter-spacing:.16em;color:#80612e;font-weight:700}.guide h1{font-size:clamp(1.45rem,3vw,2rem);line-height:1.2;margin:8px 0}.topic-list{margin-top:18px}.guide article{padding:0}.guide .topic-toggle{display:flex;align-items:center;gap:12px;background:transparent;color:#172d46;text-align:start;margin:0;padding:12px 0;font-weight:600;min-height:46px;border-radius:0}.topic-index{font-size:.74rem;color:#80612e;font-variant-numeric:tabular-nums}.chevron{margin-inline-start:auto;font-size:1.25rem;font-weight:400}.topic-body{padding:0 8px 14px 30px;color:#465568}.quiz-progress{display:flex;gap:12px;align-items:center;margin:14px 0 4px;font-size:.8rem;font-variant-numeric:tabular-nums}.quiz-progress progress{width:100%;height:8px;accent-color:#80612e}button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid #80612e;outline-offset:3px}aside fieldset:last-of-type{border-bottom:0}@media(max-width:760px){.guide{grid-template-columns:1fr;gap:14px}}
</style>
