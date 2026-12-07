import {test} from 'node:test';
import assert from 'node:assert/strict';
import {residentIncomeTax,annualize,superRates} from '../src/data/taxRates.js';
test('current resident tax boundaries match ATO',()=>{
 for(const [income,tax] of [[0,0],[18200,0],[45000,4020],[135000,31020],[190000,51370],[200000,55870]])assert.equal(residentIncomeTax(income,'2026-2027'),tax);
 assert.equal(residentIncomeTax(45001,'2026-2027'),4020.30);
 assert.equal(residentIncomeTax(45000,'2025-2026'),4288);
 assert.equal(residentIncomeTax(45000,'2024-2025'),4288);
 assert.equal(residentIncomeTax(120000,'2020-2021'),29467);
 assert.equal(residentIncomeTax(-1,'2026-2027'),null);
 assert.equal(residentIncomeTax(100,'unknown'),null);
});
test('annualizes pay and rejects invalid inputs',()=>{
 assert.equal(annualize(40,'Hourly',38,5,52),79040);
 assert.equal(annualize(5000,'Monthly'),60000);
 assert.equal(annualize(250,'Daily',38,5,48),60000);
 assert.equal(annualize(-1,'Yearly'),null);
 assert.equal(annualize(40,'Hourly',200),null);
 assert.equal(superRates['2026-2027'],.12);
});

import {parsePayRequest,estimateRequest} from '../src/data/payAssistant.js';
test('pay assistant parses explicit pay scenarios and rejects ambiguous requests',()=>{
 assert.deepEqual(parsePayRequest('100k per year including super'),{amount:100000,cycle:'Yearly',includesSuper:true,superBasis:'including'});
 assert.equal(parsePayRequest('45 per hour excluding super').cycle,'Hourly');
 assert.equal(parsePayRequest('100k or 80k per year'),null);
 assert.equal(parsePayRequest('-100 per week excluding super'),null);
});
test('pay assistant delegates arithmetic to resident rules',()=>{
 const opts={year:'2026-2027',hours:38,days:5,weeks:52,includeLevy:false};
 const e=estimateRequest(parsePayRequest('112k per year including super'),opts);
 assert.equal(e.gross,100000);assert.equal(e.tax,residentIncomeTax(100000,opts.year));assert.equal(e.monthly,e.net/12);
 assert.equal(estimateRequest(parsePayRequest('200k per year including super'),opts),null);
});
