import test from 'node:test'
import assert from 'node:assert/strict'
import {estimateIncomeTax} from '../domain/tax.js'
const calc=(gross,year='2025-26',residency='resident',deductions=0)=>estimateIncomeTax({gross,year,residency,deductions})
test('resident tax-free threshold and non-refundable offset',()=>{assert.equal(calc(18200).incomeTax,0);assert.equal(calc(20000).incomeTax,0)})
test('resident brackets in both years',()=>{for(const [gross,oldRate,newRate] of [[45000,4288,4020],[135000,31288,31020],[190000,51638,51370],[200000,56138,55870]]){assert.equal(calc(gross).baseTax,oldRate);assert.equal(calc(gross,'2026-27').baseTax,newRate)}})
test('foreign brackets and no LITO',()=>{assert.equal(calc(45000,'2026-27','foreign').incomeTax,13500);assert.equal(calc(190000,'2025-26','foreign').incomeTax,60850)})
test('deductions and LITO taper',()=>{assert.equal(calc(50000,'2025-26','resident',5000).incomeTax,3963);assert.equal(calc(50000).lito,250);assert.equal(calc(66667).lito,0)})
test('unsupported scenarios and invalid data fail closed',()=>{for(const args of [[100,'2024-25'],[100,'2025-26','whm'],[-1],[100,'2025-26','resident',101],[NaN]])assert.throws(()=>calc(...args),RangeError)})
