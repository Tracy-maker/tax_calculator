// ATO Australian resident marginal rates; continuous bracket boundaries.
// https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
const brackets=(limits,rates)=>rates.map((rate,i)=>({incomeMin:i?limits[i-1]:0,incomeMax:limits[i]??Infinity,rate}));
const modern=rate=>brackets([18200,45000,135000,190000],[0,rate,.30,.37,.45]);
const earlier=brackets([18200,45000,120000,180000],[0,.19,.325,.37,.45]);
export const taxRates={
 '2026-2027':modern(.15),'2025-2026':modern(.16),'2024-2025':modern(.16),
 '2023-2024':earlier,'2022-2023':earlier,'2021-2022':earlier,'2020-2021':earlier,
 '2019-2020':brackets([18200,37000,90000,180000],[0,.19,.325,.37,.45]),
 '2018-2019':brackets([18200,37000,90000,180000],[0,.19,.325,.37,.45])
};
export const superRates={'2026-2027':.12,'2025-2026':.12,'2024-2025':.115,'2023-2024':.11,'2022-2023':.105,'2021-2022':.10,'2020-2021':.095,'2019-2020':.095,'2018-2019':.095};
export function residentIncomeTax(income,year){
 if(!Number.isFinite(income)||income<0||!Object.hasOwn(taxRates,year))return null;
 return Math.round(taxRates[year].reduce((total,b)=>total+Math.max(0,Math.min(income,b.incomeMax)-b.incomeMin)*b.rate,0)*100)/100;
}
export function annualize(amount,cycle,hours=38,days=5,weeks=52){
 if(![amount,hours,days,weeks].every(Number.isFinite)||amount<0||hours<=0||hours>168||days<=0||days>7||weeks<=0||weeks>52)return null;
 const factor={Yearly:1,Monthly:12,Fortnightly:26,Weekly:52,Daily:days*weeks,Hourly:hours*weeks}[cycle];
 return factor?Math.round(amount*factor*100)/100:null;
}
