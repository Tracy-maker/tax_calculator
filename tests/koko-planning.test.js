import test from 'node:test'
import assert from 'node:assert/strict'
import {calculatePlan} from '../domain/planning.js'
const base={income:5000,essentials:2400,other:600,target:12000,saved:3000,months:12}
test('monthly balance and goal requirement are deterministic',()=>assert.deepEqual(calculatePlan(base),{valid:true,balance:2000,required:750}))
test('negative balance remains visible',()=>assert.equal(calculatePlan({...base,income:1000}).balance,-2000))
test('completed goal never requires negative savings',()=>assert.equal(calculatePlan({...base,saved:13000}).required,0))
test('invalid, negative or non-finite amounts and fractional months are rejected',()=>{for(const bad of [{income:''},{other:-1},{target:Infinity},{months:0},{months:1.5}])assert.equal(calculatePlan({...base,...bad}).valid,false)})
