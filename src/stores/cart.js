import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cartService } from '@/services/cartService'
import { calcTotals } from '@/utils/pricing'
import { useProductStore } from './products'
import { useSettingsStore } from './settings'

// Cart stores only { productId, color, qty }. Price/name/stock always come from the product store.
export const useCartStore = defineStore('cart', () => {
  const ps = useProductStore(), st = useSettingsStore()
  cartService.prune()
  const items = ref(cartService.items())
  cartService.subscribe(() => { items.value = cartService.items() })
  const keyOf = (i) => `${i.productId}::${i.color}`
  const lines = computed(() => items.value.map((i) => ({ ...i, key: keyOf(i), product: ps.byId(i.productId) })).filter((l) => l.product))
  const count = computed(() => lines.value.reduce((a, l) => a + l.qty, 0))
  const totals = (method = 'standard') => calcTotals(lines.value, method, st.settings)
  const lineOf = (k) => items.value.find((i) => keyOf(i) === k)

  return {
    items, lines, count, totals,
    addItem: (productId, color, qty = 1) => { const r = cartService.add(productId, color, qty); return r.ok ? (r.capped ? { ok: false, reason: 'max' } : { ok: true }) : { ok: false, reason: r.error === 'out' ? 'out' : 'storage', message: r.message } },
    setQty: (k, qty) => { const l = lineOf(k); if (l) cartService.setQty(l.productId, l.color, qty) },
    remove: (k) => { const l = lineOf(k); if (l) cartService.remove(l.productId, l.color) },
    clear: () => cartService.clear(),
    checkStock: () => cartService.reconcile()
  }
})
