export function calculatePlan({income,essentials,other,target,saved,months}) {
  const valid = [income,essentials,other,target,saved].every(n => Number.isFinite(n) && n >= 0)
    && Number.isInteger(months) && months > 0
  if (!valid) return {valid:false,balance:null,required:null}
  return {valid:true,balance:income-essentials-other,required:Math.max(0,target-saved)/months}
}
