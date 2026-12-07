export const employmentTypes = ['full-time','part-time','casual','contractor','self-employed']
export function annualIncome(amount, frequency, hours = 38, weeks = 52) {
  if (![amount,hours,weeks].every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0) || hours>168 || weeks>53) throw new RangeError('Invalid income or working time')
  const factors={annual:1,monthly:12,fortnightly:26,weekly:weeks,hourly:hours*weeks}
  if (!Object.hasOwn(factors,frequency)) throw new RangeError('Invalid frequency')
  return Math.round(amount*factors[frequency]*100)/100
}
export function sumIncome(entries) {
  return Math.round(entries.reduce((sum,e)=>sum+annualIncome(e.amount,e.frequency,e.hours,e.weeks),0)*100)/100
}
