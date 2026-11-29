import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useToast } from './useToast'
import { useI18n } from './useI18n'

export function useShopActions() {
  const cart = useCartStore(), wl = useWishlistStore(), toast = useToast(), { t } = useI18n()
  function addToCart(p, color, qty = 1) {
    const c = color ?? p.colors?.[0]?.name ?? ''
    const r = cart.addItem(p.id, c, qty)
    if (r.ok) toast.push(t('toast.added', { name: p.name }), 'success')
    else if (r.reason === 'out') toast.push(t('toast.out'), 'error')
    else if (r.reason === 'storage') toast.push(r.message, 'error', 7000)
    else toast.push(t('toast.max', { n: p.stock }), 'warning')
    return r
  }
  function toggleWishlist(p) {
    const on = wl.toggle(p.id)
    toast.push(t(on ? 'toast.wlAdded' : 'toast.wlRemoved'), 'info')
  }
  function moveToCart(p) {
    const r = addToCart(p)
    if (r.ok) wl.remove(p.id)
  }
  return { addToCart, toggleWishlist, moveToCart }
}
