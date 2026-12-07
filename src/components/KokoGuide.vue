<script setup>
const topics=[
 ['Getting started','Apply for a TFN if eligible and learn how myGov links to the ATO.'],
 ['Tax residency','Immigration status and tax residency are separate. Check the ATO residency tests.'],
 ['Starting work','Keep payslips and understand PAYG withholding and super contributions.'],
 ['Tax returns','Review income statements and other income before lodging your return.'],
 ['Deductions','Keep evidence of eligible work-related expenses and exclude reimbursed costs.'],
 ['Contracting','Check whether you need an ABN, GST registration or PAYG instalments.'],
 ['Leaving Australia','Check final tax obligations and whether you qualify for a departing Australia superannuation payment.']
]
</script>
<template>
<section class="guide"><h2>New to Australian tax?</h2><p>General information in English, not personal tax advice.</p><details v-for="topic in topics" :key="topic[0]"><summary>{{topic[0]}}</summary><p>{{topic[1]}}</p></details><a href="https://www.ato.gov.au/" target="_blank" rel="noopener noreferrer">Australian Taxation Office — official guidance</a></section>
</template>
<style scoped>
.guide{background:#f5f3eb;color:#28483f;border-radius:20px;padding:2rem;margin:2rem auto}.guide h2{font-size:1.5rem;font-weight:600}.guide details{border-bottom:1px solid #b7c4b5;padding:1rem 0}.guide summary{cursor:pointer;font-weight:600}.guide p{margin:.5rem 0}.guide a{text-decoration:underline}
</style>
