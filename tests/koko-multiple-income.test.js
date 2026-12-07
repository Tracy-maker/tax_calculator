import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sumIncome} from '../domain/income.js'
test('combines annual salary, casual hours and weekly earnings',()=>{
  assert.equal(sumIncome([{amount:50000,frequency:'annual'},{amount:30,frequency:'hourly',hours:10,weeks:40},{amount:200,frequency:'weekly',weeks:20}]),66000)
})
test('rejects invalid income in any job',()=>{
  assert.throws(()=>sumIncome([{amount:100,frequency:'annual'},{amount:-1,frequency:'weekly'}]),RangeError)
})
