import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { calcTotals } from '@/utils/pricing'
import { useProductStore } from './products'
import { useSettingsStore } from './settings'

// Cart stores only { productId, color, qty }. Price/name/stock always come from the product store.
export const useCartStore = defineStore('cart', () => {
  const ps = useProductStore(), st = useSettingsStore()
  const items = ref(load('cart', []).filter((i) => ps.byId(i.productId)))
  watch(items, (v) => save('cart', v), { deep: true })
  const keyOf = (i) => `${i.productId}::${i.color}`
  const lines = computed(() => items.value.map((i) => ({ ...i, key: keyOf(i), product: ps.byId(i.productId) })).filter((l) => l.product))
  const count = computed(() => lines.value.reduce((a, l) => a + l.qty, 0))
  const totals = (method = 'standard') => calcTotals(lines.value, method, st.settings)

  function addItem(productId, color, qty = 1) {
    const p = ps.byId(productId)
    qty = Math.floor(Number(qty))
    if (!p || p.stock < 1) return { ok: false, reason: 'out' }
    if (!Number.isFinite(qty) || qty < 1) qty = 1
    const it = items.value.find((i) => i.productId === productId && i.color === color)
    const want = (it ? it.qty : 0) + qty
    const final = Math.min(want, p.stock)
    if (it) it.qty = final; else items.value.push({ productId, color, qty: final })
    return want > p.stock ? { ok: false, reason: 'max' } : { ok: true }
  }
  function setQty(k, qty) {
    const it = items.value.find((i) => keyOf(i) === k)
    const p = it && ps.byId(it.productId)
    if (!p) return
    qty = Math.floor(Number(qty))
    if (!Number.isFinite(qty) || qty < 1) qty = 1
    it.qty = Math.min(qty, Math.max(1, p.stock))
  }
  const remove = (k) => { items.value = items.value.filter((i) => keyOf(i) !== k) }
  const clear = () => { items.value = [] }
  // Re-validate against current stock. Returns number of lines adjusted/removed.
  function checkStock() {
    let n = 0
    items.value = items.value.filter((i) => {
      const p = ps.byId(i.productId)
      if (!p || p.stock < 1) { n++; return false }
      if (i.qty > p.stock) { i.qty = p.stock; n++ }
      return true
    })
    return n
  }
  return { items, lines, count, totals, addItem, setQty, remove, clear, checkStock }
})
