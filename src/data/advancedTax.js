import {taxRates,superRates,residentIncomeTax,annualize} from './taxRates.js'
export const advancedYears=['2026-2027','2025-2026','2024-2025'];
export const sources={
 resident:'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents',
 foreign:'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-foreign-residents',
 whm:'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-working-holiday-makers',
 lito:'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/tax-offsets-a-m/low-income-tax-offset',
 help:'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds',
 medicare:'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners',
 mls:'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates',
 super:'https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee'
}
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
export function lito(income){return round(Math.max(0,income<=37500?700:income<=45000?700-(income-37500)*.05:325-(income-45000)*.015))}
export function studyRepayment(income,year){
 const p={'2026-2027':[69528,129717,186050,9028],'2025-2026':[67000,125000,179285,8700]}[year];
 if(!p)return null;
 return round(income<=p[0]?0:income<=p[1]?(income-p[0])*.15:income<=p[2]?p[3]+(income-p[1])*.17:income*.1);
}
export function incomeTax(income,year,status){
 if(status==='resident')return residentIncomeTax(income,year);
 if(!advancedYears.includes(year))return null;
 if(status!=='foreign'&&status!=='whm')return null;
 return round(Math.min(income,45000)*(status==='whm'?.15:.30)+Math.max(0,Math.min(income,135000)-45000)*.30+Math.max(0,Math.min(income,190000)-135000)*.37+Math.max(0,income-190000)*.45);
}
export function estimate(o){
 const {year,cycle,status='resident',packageIncludesSuper=false,superEligible=true,levyMode='standard',hasLoan=false,uninsured=false}=o;
 const amount=Number(o.amount),hours=Number(o.hours??38),days=Number(o.days??5),weeks=Number(o.weeks??52);
 const other=Number(o.other??0),deductions=Number(o.deductions??0),loanAdditions=Number(o.loanAdditions??0),loanBalance=Number(o.loanBalance??0);
 if(String(o.amount??'').trim()===''||![amount,other,deductions,loanAdditions,loanBalance].every(n=>Number.isFinite(n)&&n>=0)||!advancedYears.includes(year))return null;
 const annual=annualize(amount,cycle,hours,days,weeks);if(annual===null)return null;
 const rate=superEligible?superRates[year]:0,cap={'2026-2027':270830,'2025-2026':250000,'2024-2025':260280}[year];
 const salary=round(packageIncludesSuper?annual>cap*(1+rate)?annual-cap*rate:annual/(1+rate):annual);
 const sg=round(Math.min(salary,cap)*rate),gross=round(salary+other),taxable=round(Math.max(0,gross-deductions));
 const base=incomeTax(taxable,year,status);if(base===null)return null;
 const offset=status==='resident'?Math.min(base,lito(taxable)):0,tax=round(base-offset);
 let levy=0;const warnings=[];
 if(status==='resident'&&levyMode!=='exempt'){
 const threshold=year==='2025-2026'?28011:year==='2024-2025'?27222:null;
 if(levyMode==='single'&&threshold!==null)levy=round(Math.min(taxable*.02,Math.max(0,taxable-threshold)*.1));
 else {levy=round(taxable*.02);if(levyMode==='single')warnings.push('Current-year low-income Medicare threshold not verified; standard 2% shown.');}
 }
 if(status==='whm')warnings.push('WHM rate assumes all income is eligible WHM income and no treaty exception. Medicare is excluded; resident WHMs may owe levy.');
 const repaymentIncome=taxable+loanAdditions;
 let help=0;if(hasLoan){const r=studyRepayment(repaymentIncome,year);if(r===null)return null;help=round(Math.min(r,loanBalance));}
 let mls=0;if(uninsured&&status==='resident'&&levyMode!=='exempt'){
 const limits={'2026-2027':[105000,123000,164000],'2025-2026':[101000,118000,158000],'2024-2025':[97000,113000,151000]}[year];
 mls=round(taxable*(taxable>limits[2]?.015:taxable>limits[1]?.0125:taxable>limits[0]?.01:0));
 warnings.push('MLS assumes single, no dependants, no hospital cover all year, and taxable income equals MLS income.');
 }
 if(year!=='2026-2027')warnings.push('Earlier SG cap assumes earnings evenly paid across quarters.');
 const net=round(gross-tax-levy-help-mls);
 return {salary,sg,gross,taxable,base,offset,tax,levy,help,mls,net,package:round(salary+sg),effective:gross?round((gross-net)/gross*100):0,warnings};
}
