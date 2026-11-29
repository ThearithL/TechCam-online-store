import { productService } from './productService'
import { categoryService } from './categoryService'
import { brandService } from './brandService'

export const CSV_HEADERS = ['name', 'category', 'categoryKm', 'brand', 'price', 'discountPrice', 'stock', 'sku', 'description', 'warranty', 'featured', 'images', 'specifications', 'colors']

// Minimal RFC-4180 CSV parser (quotes, escaped quotes, commas/newlines inside quotes).
export function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false
  text = text.replace(/^﻿/, '')
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++ } else q = false } else cell += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some((x) => x.trim())) rows.push(row); row = [] }
    else cell += c
  }
  row.push(cell); if (row.some((x) => x.trim())) rows.push(row)
  if (!rows.length) return []
  const head = rows[0].map((h) => h.trim())
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])))
}

export function parseFile(text, filename) {
  if (/\.json$/i.test(filename)) {
    const data = JSON.parse(text)
    if (!Array.isArray(data)) throw new Error('JSON must be an array of products')
    return data
  }
  return parseCsv(text)
}

const list = (v) => (Array.isArray(v) ? v.map(String) : String(v || '').split('|')).map((x) => x.trim()).filter(Boolean)
const bool = (v) => v === true || /^(1|true|yes|y)$/i.test(String(v || '').trim())
function specs(v) {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v
  return Object.fromEntries(list(v).map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : null }).filter(Boolean))
}
const colors = (v) => list(v).map((c) => { const [n, h] = c.split(':'); return n?.trim() ? { name: n.trim(), hex: (h || '#111827').trim() } : null }).filter(Boolean)

// Turns raw rows into a preview plan. Nothing is saved here.
export function buildPlan(rows, imageNames = new Set()) {
  const cats = categoryService.all(), brands = brandService.all()
  const findCat = (n) => cats.find((c) => c.name.en.toLowerCase() === n.toLowerCase())
  const findBrand = (n) => brands.find((b) => b.name.toLowerCase() === n.toLowerCase())
  const seenSku = new Set(productService.all().map((p) => p.sku.toLowerCase()))
  return rows.map((r, i) => {
    const errors = [], warnings = []
    const name = String(r.name || '').trim(), category = String(r.category || '').trim(), brand = String(r.brand || '').trim()
    const price = Number(r.price), dp = r.discountPrice === '' || r.discountPrice == null ? null : Number(r.discountPrice), stock = r.stock === '' || r.stock == null ? 0 : Number(r.stock)
    if (!name) errors.push('name missing')
    if (!category) errors.push('category missing')
    if (!brand) errors.push('brand missing')
    if (!(price > 0)) errors.push('price must be > 0')
    if (dp != null && !(dp > 0 && dp < price)) errors.push('discountPrice must be below price')
    if (!Number.isInteger(stock) || stock < 0) errors.push('stock must be a whole number')
    const sku = String(r.sku || '').trim()
    if (sku) { if (seenSku.has(sku.toLowerCase())) errors.push(`SKU "${sku}" already exists`); else seenSku.add(sku.toLowerCase()) }
    const images = list(r.images)
    for (const im of images) if (!imageNames.has(im)) warnings.push(`image "${im}" not selected`)
    return {
      row: i + 2, errors, warnings, newCategory: !!category && !findCat(category), newBrand: !!brand && !findBrand(brand),
      data: { name, category, categoryKm: String(r.categoryKm || '').trim(), brand, price, discountPrice: dp, stock, sku, description: String(r.description || ''), warranty: String(r.warranty || ''), featured: bool(r.featured), images, specifications: specs(r.specifications), colors: colors(r.colors) }
    }
  })
}

// Saves valid rows. `getImage(name)` resolves a file name to a data URL (or null). Stops on the first storage error.
export async function runImport(plan, getImage) {
  let added = 0, failed = []
  for (const p of plan) {
    if (p.errors.length) continue
    const d = p.data
    let cat = categoryService.all().find((c) => c.name.en.toLowerCase() === d.category.toLowerCase())
    if (!cat) { const r = categoryService.create({ en: d.category, km: d.categoryKm }); if (!r.ok) return { added, failed, stopped: r.message }; cat = r.data }
    let br = brandService.all().find((b) => b.name.toLowerCase() === d.brand.toLowerCase())
    if (!br) { const r = brandService.create({ name: d.brand }); if (!r.ok) return { added, failed, stopped: r.message }; br = r.data }
    const images = []
    for (const n of d.images) { const u = await getImage(n); if (u) images.push(u) }
    const r = productService.create({ ...d, categoryId: cat.id, brandId: br.id, images })
    if (r.ok) added++
    else if (r.error === 'quota' || r.error === 'unavailable') return { added, failed, stopped: r.message }
    else failed.push(`Row ${p.row}: ${r.message}`)
  }
  return { added, failed, stopped: '' }
}

export const templateCsv = () => [CSV_HEADERS.join(','),
  'Sample Laptop,Laptops,,Asus,1000,900,10,LAP-001,"Light and fast",1 year,yes,laptop-1.jpg|laptop-2.jpg,Processor: Core i7|Memory: 16GB,Silver:#c0c0c0|Black:#111827'].join('\n')

// ---- Catalog bundled with the project (public/catalog). Loaded only when the admin clicks the button.
async function fetchImageFile(url, name) {
  try {
    const r = await fetch(url)
    if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) return null
    return new File([await r.blob()], name, { type: r.headers.get('content-type') })
  } catch { return null }
}
export async function loadBundledCatalog(fileToDataUrl, presets) {
  const res = await fetch('/catalog/products.csv')
  if (!res.ok) throw new Error('catalog/products.csv was not found in the project')
  const rows = parseFile(await res.text(), 'products.csv')
  const names = [...new Set(rows.flatMap((r) => list(r.images)))]
  const files = {}
  for (const n of names) { const f = await fetchImageFile('/catalog/photos/' + n, n); if (f) files[n] = f }
  const plan = buildPlan(rows, new Set(Object.keys(files)))
  const cache = {}
  const out = await runImport(plan, async (n) => { if (!files[n]) return null; if (!(n in cache)) { try { cache[n] = await fileToDataUrl(files[n], presets.product) } catch { cache[n] = null } } return cache[n] })
  if (out.stopped) return { ...out, logos: 0 }
  const logos = 0
  return { ...out, logos }
}
