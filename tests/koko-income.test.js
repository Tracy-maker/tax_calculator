import test from 'node:test'
import assert from 'node:assert/strict'
import {annualIncome,sumIncome} from '../domain/income.js'
test('annualises hourly and monthly income',()=>{
 assert.equal(annualIncome(40,'hourly',20,50),40000)
 assert.equal(annualIncome(5000,'monthly'),60000)
})
test('rejects invalid inputs',()=>{
 for(const amount of [-1,NaN,Infinity,'40']) assert.throws(()=>annualIncome(amount,'annual'))
 assert.throws(()=>annualIncome(40,'hourly',169,52))
 assert.throws(()=>annualIncome(40,'unknown'))
})
test('combines jobs',()=>assert.equal(sumIncome([{amount:50000,frequency:'annual'},{amount:500,frequency:'weekly',weeks:40}]),70000))
