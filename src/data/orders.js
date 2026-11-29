import { buildOrder } from '@/utils/pricing'
// [userId, status, daysAgo, [[productId, qty]], delivery, payment]
const SPEC = [
  [1, 'delivered', 20, [[5, 1]], 'standard', 'cod'],
  [1, 'processing', 6, [[28, 1], [22, 1]], 'express', 'bank'],
  [1, 'cancelled', 12, [[18, 1]], 'standard', 'other'],
  [3, 'shipped', 3, [[11, 1]], 'express', 'cod'],
  [3, 'pending', 1, [[25, 1], [27, 2]], 'standard', 'cod'],
  [4, 'confirmed', 2, [[1, 1]], 'standard', 'bank']
]
export function buildOrders(products, users, settings) {
  return SPEC.map(([uid, status, days, items, method, payment], i) => {
    const user = users.find((u) => u.id === uid)
    const lines = items.map(([pid, qty]) => { const product = products.find((p) => p.id === pid); return { product, qty, color: product.colors[0].name } })
    const at = new Date(Date.now() - days * 864e5).toISOString()
    return buildOrder({
      id: `TC-${at.slice(0, 10).replace(/-/g, '')}-${1001 + i}`, user,
      customer: { name: user.name, phone: user.phone, email: user.email, province: user.address.province, district: user.address.district, address: user.address.line, notes: '' },
      lines, method, payment, settings, status, createdAt: at
    })
  })
}
