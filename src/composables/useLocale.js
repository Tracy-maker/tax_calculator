import { ref, watch } from 'vue'
import { languages, copy } from '../locales/journey.js'
const saved = typeof window !== 'undefined' ? window.localStorage.getItem('koko-locale') : null
const locale = ref(Object.hasOwn(languages, saved) ? saved : 'en')
watch(locale, value => {
  document.documentElement.lang = value
  document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr'
  window.localStorage.setItem('koko-locale', value)
}, { immediate: typeof window !== 'undefined' })
export function useLocale() {
  return { locale, languages, t: index => copy[locale.value]?.[index] ?? copy.en[index] }
}
