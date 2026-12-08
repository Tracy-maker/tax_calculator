import { ref, watch } from 'vue'
import { copy } from '../locales/journey.js'
const languages = Object.freeze({en:'English',zh:'简体中文',vi:'Tiếng Việt'})
const saved = typeof window !== 'undefined' ? window.localStorage.getItem('koko-locale') : null
const locale = ref(Object.hasOwn(languages, saved) ? saved : 'en')
watch(locale, value => {
  if (!Object.hasOwn(languages,value)) { locale.value='en'; return }
  document.documentElement.lang = value
  document.documentElement.dir = 'ltr'
  window.localStorage.setItem('koko-locale', value)
}, { immediate: typeof window !== 'undefined' })
export function useLocale() {
  return { locale, languages, t: index => copy[locale.value]?.[index] ?? copy.en[index] }
}
