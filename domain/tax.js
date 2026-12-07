// Full-year ordinary income tax only; no Medicare, HELP, MLS or other offsets.
// Sources: https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
// https://www.ato.gov.au/tax-rates-and-codes/tax-rates-foreign-residents
// https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset
export const years = ['2025-26','2026-27']
const cents = n => Math.round(n * 100) / 100
export function estimateIncomeTax({year,residency,gross,deductions=0}) {
  if (!years.includes(year) || !['resident','foreign'].includes(residency)) throw new RangeError('Unsupported year or residency')
  if (![gross,deductions].every(n=>Number.isFinite(n)&&n>=0&&n<=1e9) || deductions>gross) throw new RangeError('Invalid income or deductions')
  const taxable = cents(gross-deductions)
  const brackets = residency==='resident'
    ? [[18200,0],[45000,year==='2026-27'?.15:.16],[135000,.30],[190000,.37],[Infinity,.45]]
    : [[135000,.30],[190000,.37],[Infinity,.45]]
  let previous=0, base=0
  for (const [upper,rate] of brackets) {
    base+=Math.max(0,Math.min(taxable,upper)-previous)*rate
    previous=upper
    if(taxable<=upper) break
  }
  const lito = residency==='resident' ? Math.min(base,Math.max(0,taxable<=37500?700:taxable<=45000?700-(taxable-37500)*.05:325-(taxable-45000)*.015)):0
  return {taxable,baseTax:cents(base),lito:cents(lito),incomeTax:cents(base-lito)}
}
