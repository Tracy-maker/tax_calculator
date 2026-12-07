<script setup>
import { ref, computed } from 'vue'
import { questions, scoreQuiz } from '../../domain/quiz.js'
const answers = ref({})
const submitted = ref(false)
const complete = computed(()=>questions.every(q=>Number.isInteger(answers.value[q.id])))
const score = computed(()=>scoreQuiz(answers.value))
function reset(){answers.value={};submitted.value=false}
</script>
<template>
<section class="quiz">
<h2>Australian tax knowledge challenge</h2>
<p>Practice quiz · English · Scores stay on this page.</p>
<form @submit.prevent="submitted=true">
<fieldset v-for="q in questions" :key="q.id" :disabled="submitted">
<legend>{{ q.question }}</legend>
<label v-for="(option,i) in q.options" :key="i"><input v-model="answers[q.id]" type="radio" :name="q.id" :value="i"/> {{ option }}</label>
<p v-if="submitted">{{ q.explanation }}</p>
</fieldset>
<button v-if="!submitted" :disabled="!complete">Check answers</button>
<p v-else role="status">Score: {{ score }} / {{ questions.length }}</p>
<button v-if="submitted" type="button" @click="reset">Try again</button>
</form>
</section>
</template>
<style scoped>
.quiz{background:#edf1e7;color:#28483f;padding:2rem;border-radius:20px;margin:2rem auto}.quiz h2{font-size:1.5rem;font-weight:600}.quiz fieldset{border:1px solid #a5b7a8;padding:1rem;margin:1rem 0;border-radius:8px}.quiz label{display:block;padding:.3rem}.quiz button{background:#28483f;color:white;padding:.6rem 1rem;border-radius:8px}.quiz button:disabled{opacity:.5}
</style>
