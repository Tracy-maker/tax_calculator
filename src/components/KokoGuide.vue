<script setup>
import {computed} from 'vue'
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
</script>
<template>
<section class="guide"><h2>{{labels[0]}}</h2><p>{{labels[1]}}</p><details v-for="topic in topics" :key="topic[0]"><summary>{{topic[0]}}</summary><p>{{topic[1]}}</p></details><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">{{labels[2]}}</a></section>
</template>
<style scoped>
.guide{background:#f5f3eb;color:#28483f;border-radius:20px;padding:2rem;margin:2rem auto}.guide h2{font-size:1.5rem;font-weight:600}.guide details{border-bottom:1px solid #b7c4b5;padding:1rem 0}.guide summary{cursor:pointer;font-weight:600}.guide p{margin:.5rem 0}.guide a{text-decoration:underline}
</style>
