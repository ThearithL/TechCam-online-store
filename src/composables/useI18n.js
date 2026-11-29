import { computed } from 'vue'
import en from '@/i18n/en'
import km from '@/i18n/km'
import { useSettingsStore } from '@/stores/settings'

export function useI18n() {
  const s = useSettingsStore()
  const t = (key, params) => {
    let v = (s.language === 'km' && km[key]) || en[key] || key
    if (params) for (const k in params) v = v.replace(`{${k}}`, params[k])
    return v
  }
  const loc = (o) => (o && typeof o === 'object' ? o[s.language] || o.en : o)
  const date = (d) => new Date(d).toLocaleDateString(s.language === 'km' ? 'km-KH' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  return { t, loc, date, money: s.money, lang: computed(() => s.language) }
}
