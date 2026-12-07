import test from 'node:test'
import assert from 'node:assert/strict'
import { knowledgeAnswer, validateQuestion } from '../server/knowledge.js'
test('knowledge fallback is labelled and returns educational content',()=>{
 const result=knowledgeAnswer('What is a TFN?')
 assert.equal(result.mode,'knowledge-base')
 assert.match(result.answer,/identifies/)
 assert.equal(result.source,'https://www.ato.gov.au/')
})
test('unknown questions do not invent personal advice',()=>{
 assert.match(knowledgeAnswer('Calculate my refund').answer,/Consult the ATO/)
})
test('invalid inputs are rejected',()=>{
 for(const question of ['', '   ', 123, 'x'.repeat(501)]) assert.throws(()=>validateQuestion({question}))
 assert.equal(validateQuestion({question:' TFN '}),'TFN')
})
