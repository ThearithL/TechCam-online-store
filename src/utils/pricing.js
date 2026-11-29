const r2 = (n) => Math.round(n * 100) / 100
export const discountPct = (price, original) => (original > price && original > 0 ? Math.round((1 - price / original) * 100) : 0)

// Totals are always recomputed from current product data - never from displayed values.
export function calcTotals(lines, method, settings) {
  let subtotal = 0, discount = 0, count = 0
  for (const l of lines) {
    subtotal += l.product.originalPrice * l.qty
    discount += (l.product.originalPrice - l.product.price) * l.qty
    count += l.qty
  }
  const net = subtotal - discount
  const deliveryFee = !lines.length ? 0
    : method === 'express' ? settings.deliveryFees.express
    : net >= settings.freeShippingThreshold ? 0 : settings.deliveryFees.standard
  return { subtotal: r2(subtotal), discount: r2(discount), deliveryFee: r2(deliveryFee), total: r2(net + deliveryFee), count }
}

export function buildOrder({ id, user, customer, lines, method, payment, settings, status = 'pending', createdAt = new Date().toISOString() }) {
  const t = calcTotals(lines, method, settings)
  return {
    id, userId: user.id, customer,
    items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, image: l.product.images[0], color: l.color, qty: l.qty, unitPrice: l.product.price, originalPrice: l.product.originalPrice })),
    deliveryMethod: method, paymentMethod: payment,
    subtotal: t.subtotal, discount: t.discount, deliveryFee: t.deliveryFee, total: t.total,
    status, statusHistory: [{ status, at: createdAt }], createdAt
  }
}
