import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { DEFAULT_SETTINGS } from '@/utils/seed'

export const useSettingsStore = defineStore('settings', () => {
  const saved = load('settings', {})
  const settings = ref({ ...DEFAULT_SETTINGS, ...saved, deliveryFees: { ...DEFAULT_SETTINGS.deliveryFees, ...(saved.deliveryFees || {}) } })
  watch(settings, (v) => { save('settings', v); document.documentElement.lang = v.language }, { deep: true, immediate: true })
  const language = computed(() => settings.value.language)
  const currency = computed(() => settings.value.currency)
  const setLanguage = (l) => { settings.value.language = l }
  const setCurrency = (c) => { settings.value.currency = c }
  // Orders are stored in USD; KHR is converted for display only (rounded to nearest 100).
  function money(usd) {
    const n = Number(usd) || 0
    if (settings.value.currency === 'KHR') return '៛' + (Math.round((n * settings.value.exchangeRate) / 100) * 100).toLocaleString('en-US')
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
  }
  return { settings, language, currency, setLanguage, setCurrency, money }
})
