import { load, save, remove } from './storage'
import { buildProducts } from '@/data/products'
import { buildCategories } from '@/data/categories'
import { buildUsers } from '@/data/users'
import { buildOrders } from '@/data/orders'

export const DEFAULT_SETTINGS = { language: 'en', currency: 'USD', exchangeRate: 4100, freeShippingThreshold: 100, deliveryFees: { standard: 3, express: 8 } }
export const SEED_VERSION = '2'

export function ensureSeed() {
  if (load('version') === SEED_VERSION) return
  ;['products', 'categories', 'users', 'orders', 'cart', 'wishlist', 'session', 'adminSession', 'recent'].forEach(remove)
  const products = buildProducts(), users = buildUsers()
  save('products', products)
  save('categories', buildCategories())
  save('users', users)
  save('orders', buildOrders(products, users, DEFAULT_SETTINGS))
  save('version', SEED_VERSION)
}
export function resetDemo() {
  ;['version', 'settings', 'messages', 'newsletter'].forEach(remove)
  ensureSeed()
}
