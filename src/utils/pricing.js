const r2 = (n) => Math.round(n * 100) / 100
// A product has a regular `price` and an optional `discountPrice` (only valid when lower than price).
export const hasDiscount = (p) => Number(p?.discountPrice) > 0 && Number(p.discountPrice) < Number(p.price)
export const unitPrice = (p) => (hasDiscount(p) ? Number(p.discountPrice) : Number(p?.price) || 0)
export const discountPct = (p) => (hasDiscount(p) ? Math.round((1 - Number(p.discountPrice) / Number(p.price)) * 100) : 0)

// Totals are always recomputed from current product data - never from displayed values.
export function calcTotals(lines, method, settings) {
  let subtotal = 0, discount = 0, count = 0
  for (const l of lines) {
    subtotal += l.product.price * l.qty
    discount += (l.product.price - unitPrice(l.product)) * l.qty
    count += l.qty
  }
  const net = subtotal - discount
  // A threshold of 0 means "no free shipping", not "always free" (the Home page treats 0 the same way).
  const free = settings.freeShippingThreshold > 0 && net >= settings.freeShippingThreshold
  const deliveryFee = !lines.length ? 0
    : method === 'express' ? settings.deliveryFees.express
    : free ? 0 : settings.deliveryFees.standard
  return { subtotal: r2(subtotal), discount: r2(discount), deliveryFee: r2(deliveryFee), total: r2(net + deliveryFee), count }
}

// Order items keep a price snapshot but NOT the image (images are base64 and would bloat localStorage).
export function buildOrder({ id, user, customer, lines, method, payment, settings, status = 'pending', createdAt = new Date().toISOString() }) {
  const t = calcTotals(lines, method, settings)
  return {
    id, userId: user.id, customer,
    items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, color: l.color, qty: l.qty, unitPrice: unitPrice(l.product), originalPrice: l.product.price })),
    deliveryMethod: method, paymentMethod: payment, paymentStatus: 'unpaid',
    subtotal: t.subtotal, discount: t.discount, deliveryFee: t.deliveryFee, total: t.total,
    status, statusHistory: [{ status, at: createdAt }], createdAt
  }
}
