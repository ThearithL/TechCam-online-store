<script setup>
import { ref, reactive, computed } from 'vue'
import { Pencil, Trash2, Plus, Package, Upload, Download } from 'lucide-vue-next'
import Modal from '@/components/common/Modal.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import FormField from '@/components/common/FormField.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import ImageUploader from '@/components/admin/ImageUploader.vue'
import { useProductStore } from '@/stores/products'
import { useCategoryStore } from '@/stores/categories'
import { useBrandStore } from '@/stores/brands'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { unitPrice, hasDiscount } from '@/utils/pricing'
import { parseFile, buildPlan, runImport, templateCsv, loadBundledCatalog } from '@/services/importService'
import { fileToDataUrl, PRESETS } from '@/utils/imageUpload'

const ps = useProductStore(), cs = useCategoryStore(), bs = useBrandStore(), toast = useToast(), { money } = useI18n()
const q = ref(''), cat = ref(''), brand = ref(''), sort = ref('newest'), open = ref(false), del = ref(null), editing = ref(null), errors = reactive({})
const blank = () => ({ name: '', sku: '', categoryId: cs.categories[0]?.id || '', brandId: bs.brands[0]?.id || '', price: '', discountPrice: '', stock: 0, lowStockThreshold: 5, description: '', warranty: '', images: [], colors: '', specs: '', featured: false })
const form = reactive(blank())
const setup = computed(() => cs.categories.length && bs.brands.length)

// ---- bulk import (CSV / JSON + optional image files matched by file name)
const imp = reactive({ open: false, plan: [], files: {}, busy: false, msg: '', file: '' })
const okRows = computed(() => imp.plan.filter((p) => !p.errors.length))
let dataText = '', dataName = ''
const cache = {}
function openImport() { Object.assign(imp, { open: true, plan: [], files: {}, busy: false, msg: '', file: '' }); dataText = ''; dataName = '' }
function rebuild() {
  try { imp.plan = buildPlan(parseFile(dataText, dataName), new Set(Object.keys(imp.files))); imp.msg = imp.plan.length ? '' : 'No product rows found in the file.' }
  catch (e) { imp.plan = []; imp.msg = 'Could not read the file: ' + e.message }
}
async function onData(e) { const f = e.target.files[0]; e.target.value = ''; if (!f) return; dataName = f.name; imp.file = f.name; dataText = await f.text(); rebuild() }
function onImgs(e) { for (const f of e.target.files) imp.files[f.name] = f; e.target.value = ''; if (dataText) rebuild() }
async function getImage(n) {
  if (!imp.files[n]) return null
  if (!(n in cache)) { try { cache[n] = await fileToDataUrl(imp.files[n], PRESETS.product) } catch { cache[n] = null } }
  return cache[n]
}
async function doImport() {
  imp.busy = true
  const r = await runImport(imp.plan, getImage)
  imp.busy = false
  if (r.stopped) toast.push(`Imported ${r.added}, then stopped: ${r.stopped}`, 'error', 8000)
  else toast.push(`Imported ${r.added} product(s)` + (r.failed.length ? `, ${r.failed.length} failed` : ''), r.failed.length ? 'info' : 'success', 6000)
  imp.msg = r.failed.join('\n')
  if (!r.stopped && !r.failed.length) imp.open = false
  else imp.plan = []
}
const loading = ref(false)
async function loadCatalog() {
  loading.value = true
  try {
    const r = await loadBundledCatalog(fileToDataUrl, PRESETS)
    toast.push(r.stopped ? `Loaded ${r.added} products, then stopped: ${r.stopped}` : `Loaded ${r.added} products`, r.stopped ? 'error' : 'success', 7000)
    if (!r.stopped) imp.open = false
  } catch (e) { toast.push(e.message, 'error', 7000) }
  loading.value = false
}
function downloadTemplate() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([templateCsv()], { type: 'text/csv' })); a.download = 'products-template.csv'; a.click(); URL.revokeObjectURL(a.href) }

const list = computed(() => {
  const tokens = q.value.toLowerCase().split(/\s+/).filter(Boolean)
  const r = ps.products.filter((p) => (!cat.value || p.categoryId === cat.value) && (!brand.value || p.brandId === brand.value) &&
    tokens.every((t) => `${p.name} ${p.sku} ${bs.nameOf(p.brandId)}`.toLowerCase().includes(t)))
  const by = { newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt), name: (a, b) => a.name.localeCompare(b.name), 'price-asc': (a, b) => unitPrice(a) - unitPrice(b), 'price-desc': (a, b) => unitPrice(b) - unitPrice(a), stock: (a, b) => a.stock - b.stock }
  return [...r].sort(by[sort.value])
})
const clearErrors = () => Object.keys(errors).forEach((k) => delete errors[k])
function openAdd() { editing.value = null; Object.assign(form, blank()); clearErrors(); open.value = true }
function openEdit(p) {
  editing.value = p; clearErrors()
  Object.assign(form, { ...blank(), name: p.name, sku: p.sku, categoryId: p.categoryId, brandId: p.brandId, price: p.price, discountPrice: p.discountPrice ?? '', stock: p.stock, lowStockThreshold: p.lowStockThreshold, description: p.description, warranty: p.warranty, images: [...p.images], colors: p.colors.map((c) => `${c.name}:${c.hex}`).join(', '), specs: Object.entries(p.specifications).map(([k, v]) => `${k}: ${v}`).join('\n'), featured: p.featured })
  open.value = true
}
function save() {
  const colors = form.colors.split(',').map((c) => { const [n, h] = c.split(':'); return n?.trim() ? { name: n.trim(), hex: (h || '#111827').trim() } : null }).filter(Boolean)
  const specifications = Object.fromEntries(form.specs.split('\n').map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : null }).filter(Boolean))
  const data = { name: form.name, sku: form.sku, categoryId: form.categoryId, brandId: form.brandId, price: form.price === '' ? NaN : Number(form.price), discountPrice: form.discountPrice === '' ? null : Number(form.discountPrice), stock: form.stock === '' ? NaN : Number(form.stock), lowStockThreshold: Number(form.lowStockThreshold) || 0, description: form.description, warranty: form.warranty, images: [...form.images], colors, specifications, featured: form.featured }
  const r = editing.value ? ps.update(editing.value.id, data) : ps.add(data)
  clearErrors()
  if (!r.ok) {
    Object.assign(errors, r.errors || {})
    if (!r.errors) toast.push(r.message, 'error', 7000)
    return
  }
  toast.push(editing.value ? 'Product updated' : 'Product added')
  open.value = false
}
function remove() { const r = ps.remove(del.value.id); toast.push(r.ok ? 'Product deleted' : r.message, r.ok ? 'success' : 'error') }
const stockBadge = (p) => (p.stock < 1 ? ['bg-red-100 text-red-700', 'Out of Stock'] : p.stock <= p.lowStockThreshold ? ['bg-amber-100 text-amber-800', 'Low Stock'] : ['bg-green-100 text-green-700', 'In Stock'])
</script>
<template>
  <div class="space-y-4">
    <div v-if="!setup" class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
      Before adding products, create at least one
      <RouterLink v-if="!cs.categories.length" to="/admin/categories" class="font-semibold underline">category</RouterLink><template v-if="!cs.categories.length && !bs.brands.length"> and one </template><RouterLink v-if="!bs.brands.length" to="/admin/brands" class="font-semibold underline">brand</RouterLink>.
    </div>
    <div class="flex flex-wrap gap-2">
      <input v-model="q" class="input max-w-xs" placeholder="Search name, SKU, brand…" aria-label="Search products" />
      <select v-model="cat" class="input max-w-[12rem]" aria-label="Filter by category"><option value="">All categories</option><option v-for="c in cs.categories" :key="c.id" :value="c.id">{{ c.name.en }}</option></select>
      <select v-model="brand" class="input max-w-[12rem]" aria-label="Filter by brand"><option value="">All brands</option><option v-for="b in bs.brands" :key="b.id" :value="b.id">{{ b.name }}</option></select>
      <select v-model="sort" class="input max-w-[12rem]" aria-label="Sort products"><option value="newest">Newest</option><option value="name">Name A–Z</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="stock">Stock: lowest first</option></select>
      <button class="btn-secondary ml-auto" @click="openImport"><Upload class="h-4 w-4" />Import</button>
      <button class="btn-primary" :disabled="!setup" @click="openAdd"><Plus class="h-4 w-4" />Add Product</button>
    </div>
    <EmptyState v-if="!ps.products.length" :icon="Package" title="No products yet" text="Products you add here appear instantly on the homepage and shop." compact><button class="btn-primary" :disabled="loading" @click="loadCatalog">{{ loading ? 'Loading catalog…' : 'Load the included catalog (50 products)' }}</button></EmptyState>
    <div v-else class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th class="text-right">Actions</th></tr></thead>
      <tbody>
        <tr v-for="p in list" :key="p.id">
          <td><SafeImage :src="p.images[0]" :alt="p.name" class="h-12 w-12 rounded-lg bg-slate-50 object-cover" /></td>
          <td class="min-w-[200px] font-medium">{{ p.name }}<span v-if="p.featured" class="badge ml-2 bg-blue-50 text-blue-700">Featured</span><div class="text-xs text-slate-500">{{ bs.nameOf(p.brandId) }} · {{ p.sku }}</div></td>
          <td>{{ cs.byId(p.categoryId)?.name.en }}</td>
          <td class="tabular-nums">{{ money(unitPrice(p)) }}<div v-if="hasDiscount(p)" class="text-xs text-slate-400 line-through">{{ money(p.price) }}</div></td><td>{{ p.stock }}</td>
          <td><span :class="['badge', stockBadge(p)[0]]">{{ stockBadge(p)[1] }}</span></td>
          <td class="text-right"><button class="icon-btn !h-9 !w-9 text-blue-600" :aria-label="`Edit ${p.name}`" @click="openEdit(p)"><Pencil class="h-4 w-4" /></button><button class="icon-btn !h-9 !w-9 text-red-600" :aria-label="`Delete ${p.name}`" @click="del = p"><Trash2 class="h-4 w-4" /></button></td>
        </tr>
        <tr v-if="!list.length"><td colspan="7" class="py-10 text-center text-slate-500">No products match.</td></tr>
      </tbody></table></div>

    <Modal v-model="open" :title="editing ? 'Edit product' : 'Add product'" size="lg">
      <form id="pform" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
        <FormField id="pf-name" label="Name" :error="errors.name" class="sm:col-span-2"><input id="pf-name" v-model="form.name" class="input" :class="errors.name && 'input-error'" /></FormField>
        <FormField id="pf-brand" label="Brand" :error="errors.brandId"><select id="pf-brand" v-model="form.brandId" class="input" :class="errors.brandId && 'input-error'"><option v-for="b in bs.brands" :key="b.id" :value="b.id">{{ b.name }}</option></select></FormField>
        <FormField id="pf-cat" label="Category" :error="errors.categoryId"><select id="pf-cat" v-model="form.categoryId" class="input" :class="errors.categoryId && 'input-error'"><option v-for="c in cs.categories" :key="c.id" :value="c.id">{{ c.name.en }}</option></select></FormField>
        <FormField id="pf-price" label="Price (USD)" :error="errors.price"><input id="pf-price" v-model="form.price" type="number" min="0" step="0.01" class="input" :class="errors.price && 'input-error'" /></FormField>
        <FormField id="pf-disc" label="Discount price (USD)" :error="errors.discountPrice" hint="Optional. The discount % is calculated automatically."><input id="pf-disc" v-model="form.discountPrice" type="number" min="0" step="0.01" class="input" :class="errors.discountPrice && 'input-error'" /></FormField>
        <FormField id="pf-sku" label="SKU" :error="errors.sku" hint="Leave empty to generate one."><input id="pf-sku" v-model="form.sku" class="input" :class="errors.sku && 'input-error'" /></FormField>
        <FormField id="pf-stock" label="Stock quantity" :error="errors.stock"><input id="pf-stock" v-model="form.stock" type="number" min="0" class="input" :class="errors.stock && 'input-error'" /></FormField>
        <FormField id="pf-low" label="Low-stock threshold"><input id="pf-low" v-model="form.lowStockThreshold" type="number" min="0" class="input" /></FormField>
        <FormField id="pf-war" label="Warranty (optional)"><input id="pf-war" v-model="form.warranty" class="input" placeholder="e.g. 1 year" /></FormField>
        <ImageUploader v-model="form.images" multiple :max="6" preset="product" label="Product images" hint="JPG, PNG or WebP. Each image is resized and saved in this browser. The first image is the main one." class="sm:col-span-2" />
        <FormField id="pf-col" label="Colors (optional)" hint="Format: Name:#hex, Name:#hex"><input id="pf-col" v-model="form.colors" class="input" /></FormField>
        <label class="flex items-center gap-2 self-end pb-3 text-sm"><input v-model="form.featured" type="checkbox" class="h-4 w-4" />Featured on the homepage</label>
        <FormField id="pf-desc" label="Description" class="sm:col-span-2"><textarea id="pf-desc" v-model="form.description" rows="3" class="input py-2"></textarea></FormField>
        <FormField id="pf-spec" label="Specifications (Label: Value per line)" class="sm:col-span-2"><textarea id="pf-spec" v-model="form.specs" rows="4" class="input py-2"></textarea></FormField>
      </form>
      <template #footer><button class="btn-ghost" @click="open = false">Cancel</button><button class="btn-primary" type="submit" form="pform">Save product</button></template>
    </Modal>
    <Modal v-model="imp.open" title="Import products" size="lg">
      <div class="space-y-4 text-sm">
        <p class="text-slate-600">Choose a <b>CSV or JSON</b> file. Columns: name, category, brand, price, discountPrice, stock, sku, description, warranty, featured, images (file names separated by <code>|</code>), specifications (<code>Label: Value|Label: Value</code>), colors. Missing categories and brands are created automatically.</p>
        <button class="btn-primary btn-sm" :disabled="loading" @click="loadCatalog">{{ loading ? 'Loading…' : 'Load the included catalog (50 products)' }}</button> <button class="btn-ghost btn-sm" @click="downloadTemplate"><Download class="h-4 w-4" />Download CSV template</button>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="btn-secondary cursor-pointer justify-center">1. Choose data file<input type="file" accept=".csv,.json,text/csv,application/json" class="sr-only" @change="onData" /></label>
          <label class="btn-secondary cursor-pointer justify-center">2. Choose images (optional)<input type="file" accept="image/*" multiple class="sr-only" @change="onImgs" /></label>
        </div>
        <p class="text-xs text-slate-500">{{ imp.file || 'No data file yet' }} · {{ Object.keys(imp.files).length }} image file(s) selected</p>
        <p v-if="imp.msg" class="whitespace-pre-line rounded-lg bg-amber-50 p-3 text-amber-900" role="alert">{{ imp.msg }}</p>
        <div v-if="imp.plan.length" class="max-h-64 overflow-auto rounded-lg border border-slate-200"><table class="table-x"><thead><tr><th>Row</th><th>Name</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead><tbody>
          <tr v-for="p in imp.plan" :key="p.row"><td>{{ p.row }}</td><td>{{ p.data.name || '—' }}<div class="text-xs text-slate-500">{{ p.data.category }}{{ p.newCategory ? ' (new)' : '' }} · {{ p.data.brand }}{{ p.newBrand ? ' (new)' : '' }}</div></td><td>{{ p.data.price }}</td><td>{{ p.data.stock }}</td>
            <td><span v-if="p.errors.length" class="text-red-600">{{ p.errors.join('; ') }}</span><span v-else class="text-green-700">OK</span><div v-for="w in p.warnings" :key="w" class="text-xs text-amber-700">{{ w }}</div></td></tr></tbody></table></div>
      </div>
      <template #footer><button class="btn-ghost" @click="imp.open = false">Close</button><button class="btn-primary" :disabled="!okRows.length || imp.busy" @click="doImport">{{ imp.busy ? 'Importing…' : `Import ${okRows.length} product(s)` }}</button></template>
    </Modal>
    <ConfirmDialog :model-value="!!del" title="Delete product" :message="`Delete “${del?.name}”? It will disappear from the shop, carts and wishlists. This cannot be undone.`" confirm-text="Delete" @update:model-value="del = null" @confirm="remove" />
  </div>
</template>
