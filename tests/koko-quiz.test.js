import test from 'node:test'
import assert from 'node:assert/strict'
import {questions,scoreQuiz} from '../domain/quiz.js'
test('scores only correct answers',()=>{
 assert.equal(scoreQuiz({}),0)
 assert.equal(scoreQuiz(Object.fromEntries(questions.map(q=>[q.id,q.answer]))),5)
 assert.equal(scoreQuiz({tfn:0,payg:0}),1)
})
