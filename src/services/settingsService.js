import { read, write, subscribe } from '@/utils/storage'
import { ok, storageFail } from './collection'

// Configuration defaults (not records): language, currency, delivery rules and empty store details.
export const DEFAULT_SETTINGS = {
  language: 'en', currency: 'USD', exchangeRate: 4100, freeShippingThreshold: 100,
  deliveryFees: { standard: 3, express: 8 },
  store: { phone: '', email: '', address: '', hours: '', facebook: '', instagram: '', youtube: '', telegram: '' },
  announcements: []
}
const num = (v, d) => (Number.isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : d)
function normalize(s) {
  s = s && typeof s === 'object' ? s : {}
  const d = DEFAULT_SETTINGS
  return {
    language: s.language === 'km' ? 'km' : 'en',
    currency: s.currency === 'KHR' ? 'KHR' : 'USD',
    exchangeRate: num(s.exchangeRate, d.exchangeRate) || d.exchangeRate,
    freeShippingThreshold: num(s.freeShippingThreshold, d.freeShippingThreshold),
    deliveryFees: { standard: num(s.deliveryFees?.standard, d.deliveryFees.standard), express: num(s.deliveryFees?.express, d.deliveryFees.express) },
    store: { ...d.store, ...(s.store && typeof s.store === 'object' ? Object.fromEntries(Object.keys(d.store).map((k) => [k, String(s.store[k] ?? '').trim()])) : {}) },
    announcements: Array.isArray(s.announcements) ? s.announcements.map((a) => String(a).trim()).filter(Boolean).slice(0, 5) : []
  }
}
export const settingsService = {
  get: () => normalize(read('settings', {})),
  save(patch) {
    const next = normalize({ ...this.get(), ...patch })
    const w = write('settings', next)
    return w.ok ? ok(next) : storageFail(w)
  },
  subscribe: (fn) => subscribe('settings', fn)
}
