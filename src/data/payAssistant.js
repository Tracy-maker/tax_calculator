import { taxRates, superRates, annualize, residentIncomeTax } from './taxRates.js'

// Deliberately limited natural-language grammar; no remote model or personal data.
export function parsePayRequest(input) {
  if (typeof input !== 'string' || input.length > 200) return null;
  const text = input.trim().toLowerCase().replace(/,/g, '');
  const m = text.match(/^(?:estimate\s+|compare\s+|calculate\s+)?(?:aud\s*)?\$?(\d{1,9}(?:\.\d{1,2})?)\s*(k)?\s+(?:per\s+|a\s+)?(year|month|fortnight|week|day|hour)(?:\s+(including|excluding)\s+super)?[?.]?$/);
  if (!m) return null;
  const amount = Number(m[1]) * (m[2] ? 1000 : 1);
  if (!Number.isFinite(amount) || amount > 999999999) return null;
  const cycles = {year:'Yearly',month:'Monthly',fortnight:'Fortnightly',week:'Weekly',day:'Daily',hour:'Hourly'};
  return {amount, cycle:cycles[m[3]], includesSuper:m[4]==='including', superBasis:m[4]||'unspecified'};
}
export function estimateRequest(request, options) {
  if (!request || !options || !Object.hasOwn(taxRates, options.year)) return null;
  const annual = annualize(request.amount, request.cycle, options.hours, options.days, options.weeks);
  if (annual === null) return null;
  const rate = superRates[options.year];
  // Limit inclusive-package scenarios to ordinary earnings well below contribution caps.
  if (request.includesSuper && annual > 180000) return null;
  const gross = request.includesSuper ? Math.round(annual/(1+rate)*100)/100 : annual;
  const tax = residentIncomeTax(gross,options.year);
  if(tax===null) return null;
  const levy=options.includeLevy?gross*.02:0;
  const net=gross-tax-levy;
  return {gross,tax,levy,net,monthly:net/12,fortnightly:net/26,weekly:net/52,superAmount:gross*rate};
}
