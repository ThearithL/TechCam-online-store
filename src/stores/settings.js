import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { settingsService } from '@/services/settingsService'

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref(settingsService.get())
  settingsService.subscribe(() => { settings.value = settingsService.get() })
  const apply = () => { document.documentElement.lang = settings.value.language }
  apply()
  const save = (patch) => { const r = settingsService.save(patch); apply(); return r }
  const language = computed(() => settings.value.language)
  const currency = computed(() => settings.value.currency)
  // Orders are stored in USD; KHR is converted for display only (rounded to nearest 100).
  function money(usd) {
    const n = Number(usd) || 0
    if (settings.value.currency === 'KHR') return '៛' + (Math.round((n * settings.value.exchangeRate) / 100) * 100).toLocaleString('en-US')
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
  }
  return { settings, language, currency, save, setLanguage: (l) => save({ language: l }), setCurrency: (c) => save({ currency: c }), money }
})
