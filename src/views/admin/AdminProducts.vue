<script setup>
import { ref, reactive, computed } from 'vue'
import { Pencil, Trash2, Plus } from 'lucide-vue-next'
import Modal from '@/components/common/Modal.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import FormField from '@/components/common/FormField.vue'
import { useProductStore } from '@/stores/products'
import { useCategoryStore } from '@/stores/categories'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { imagesFor } from '@/utils/images'
import { fileToDataUrl } from '@/utils/imageUpload'
import { save as saveKey } from '@/utils/storage'
import { Upload, X, Star } from 'lucide-vue-next'
const ps = useProductStore(), cs = useCategoryStore(), toast = useToast(), { money } = useI18n()
const q = ref(''), cat = ref(''), open = ref(false), del = ref(null), editing = ref(null), errors = reactive({})
const blank = () => ({ name: '', brand: '', category: cs.categories[0]?.id || '', price: '', originalPrice: '', stock: 0, lowStockThreshold: 5, description: '', warranty: '1 Year Official Warranty', images: [], urlInput: '', colors: 'Black:#111827', specs: '', featured: false, bestSelling: false, newArrival: false })
const form = reactive(blank())
const list = computed(() => ps.products.filter((p) => (!cat.value || p.category === cat.value) && (!q.value || `${p.name} ${p.brand}`.toLowerCase().includes(q.value.toLowerCase()))))
function openAdd() { editing.value = null; Object.assign(form, blank()); Object.keys(errors).forEach((k) => delete errors[k]); open.value = true }
function openEdit(p) {
  editing.value = p; Object.keys(errors).forEach((k) => delete errors[k])
  Object.assign(form, { ...blank(), name: p.name, brand: p.brand, category: p.category, price: p.price, originalPrice: p.originalPrice, stock: p.stock, lowStockThreshold: p.lowStockThreshold, description: p.description, warranty: p.warranty, images: [...p.images], urlInput: '', colors: p.colors.map((c) => `${c.name}:${c.hex}`).join(', '), specs: Object.entries(p.specifications).map(([k, v]) => `${k}: ${v}`).join('\n'), featured: p.featured, bestSelling: p.bestSelling, newArrival: p.newArrival })
  open.value = true
}
function save() {
  const x = {}, price = Number(form.price), orig = Number(form.originalPrice || form.price), stock = Number(form.stock)
  if (!form.name.trim()) x.name = 'Required'
  if (!form.brand.trim()) x.brand = 'Required'
  if (!form.category) x.category = 'Required'
  if (!(price > 0)) x.price = 'Must be greater than 0'
  if (!(orig >= price)) x.originalPrice = 'Must be at least the price'
  if (!Number.isInteger(stock) || stock < 0) x.stock = 'Whole number 0 or more'
  Object.keys(errors).forEach((k) => delete errors[k]); Object.assign(errors, x)
  if (Object.keys(x).length) return
  const colors = form.colors.split(',').map((c) => { const [n, h] = c.split(':'); return n?.trim() ? { name: n.trim(), hex: (h || '#111827').trim() } : null }).filter(Boolean)
  const specifications = Object.fromEntries(form.specs.split('\n').map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : null }).filter(Boolean))
  const data = { name: form.name.trim(), brand: form.brand.trim(), category: form.category, price, originalPrice: orig, stock, lowStockThreshold: Number(form.lowStockThreshold) || 5, description: form.description, warranty: form.warranty, colors: colors.length ? colors : [{ name: 'Black', hex: '#111827' }], specifications, featured: form.featured, bestSelling: form.bestSelling, newArrival: form.newArrival }
  const next = editing.value ? editing.value.id : Math.max(0, ...ps.products.map((p) => p.id)) + 1
  const images = form.images.length ? [...form.images] : imagesFor(form.category, next, data.brand)
  if (editing.value) { ps.update(editing.value.id, { ...data, images }); toast.push('Product updated') }
  else { ps.add({ ...data, images }); toast.push('Product added') }
  if (!saveKey('products', ps.products)) toast.push('Browser storage is full: this change will be lost on refresh. Use fewer or smaller images.', 'error', 7000)
  open.value = false
}
const MAX_IMAGES = 6, uploading = ref(false), imgError = ref('')
async function onFiles(e) {
  imgError.value = ''
  const files = [...e.target.files]; e.target.value = ''
  const room = MAX_IMAGES - form.images.length
  if (files.length > room) imgError.value = `Up to ${MAX_IMAGES} images per product.`
  uploading.value = true
  for (const f of files.slice(0, Math.max(0, room))) {
    try { form.images.push(await fileToDataUrl(f)) } catch (err) { imgError.value = `${f.name}: ${err.message}` }
  }
  uploading.value = false
}
function addUrl() {
  const u = form.urlInput.trim()
  if (!u) return
  if (!/^(https?:\/\/|\/)/.test(u)) { imgError.value = 'Use a full URL (https://…) or a path starting with /'; return }
  if (form.images.length >= MAX_IMAGES) { imgError.value = `Up to ${MAX_IMAGES} images per product.`; return }
  imgError.value = ''; form.images.push(u); form.urlInput = ''
}
const removeImage = (i) => form.images.splice(i, 1)
const makeMain = (i) => form.images.unshift(...form.images.splice(i, 1))
function remove() { ps.remove(del.value.id); toast.push('Product deleted') }
</script>
<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2">
      <input v-model="q" class="input max-w-xs" placeholder="Search products…" aria-label="Search products" />
      <select v-model="cat" class="input max-w-[14rem]" aria-label="Filter by category"><option value="">All categories</option><option v-for="c in cs.categories" :key="c.id" :value="c.id">{{ c.name.en }}</option></select>
      <button class="btn-primary ml-auto" @click="openAdd"><Plus class="h-4 w-4" />Add Product</button>
    </div>
    <div class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th class="text-right">Actions</th></tr></thead>
      <tbody>
        <tr v-for="p in list" :key="p.id">
          <td><img :src="p.images[0]" :alt="p.name" class="h-12 w-12 rounded-lg bg-slate-50 object-cover" /></td>
          <td class="min-w-[200px] font-medium">{{ p.name }}<div class="text-xs text-slate-500">{{ p.brand }}</div></td>
          <td>{{ cs.byId(p.category)?.name.en }}</td>
          <td class="tabular-nums">{{ money(p.price) }}</td><td>{{ p.stock }}</td>
          <td><span :class="['badge', p.stock < 1 ? 'bg-red-100 text-red-700' : p.stock <= p.lowStockThreshold ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-700']">{{ p.stock < 1 ? 'Out of Stock' : p.stock <= p.lowStockThreshold ? 'Low Stock' : 'In Stock' }}</span></td>
          <td class="text-right"><button class="icon-btn !h-9 !w-9 text-blue-600" :aria-label="`Edit ${p.name}`" @click="openEdit(p)"><Pencil class="h-4 w-4" /></button><button class="icon-btn !h-9 !w-9 text-red-600" :aria-label="`Delete ${p.name}`" @click="del = p"><Trash2 class="h-4 w-4" /></button></td>
        </tr>
        <tr v-if="!list.length"><td colspan="7" class="py-10 text-center text-slate-500">No products found.</td></tr>
      </tbody></table></div>

    <Modal v-model="open" :title="editing ? 'Edit product' : 'Add product'" size="lg">
      <form id="pform" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
        <FormField id="pf-name" label="Name" :error="errors.name" class="sm:col-span-2"><input id="pf-name" v-model="form.name" class="input" :class="errors.name && 'input-error'" /></FormField>
        <FormField id="pf-brand" label="Brand" :error="errors.brand"><input id="pf-brand" v-model="form.brand" class="input" :class="errors.brand && 'input-error'" /></FormField>
        <FormField id="pf-cat" label="Category" :error="errors.category"><select id="pf-cat" v-model="form.category" class="input"><option v-for="c in cs.categories" :key="c.id" :value="c.id">{{ c.name.en }}</option></select></FormField>
        <FormField id="pf-price" label="Price (USD)" :error="errors.price"><input id="pf-price" v-model="form.price" type="number" min="0" step="0.01" class="input" :class="errors.price && 'input-error'" /></FormField>
        <FormField id="pf-orig" label="Original price (USD)" :error="errors.originalPrice" hint="Discount % is calculated automatically."><input id="pf-orig" v-model="form.originalPrice" type="number" min="0" step="0.01" class="input" :class="errors.originalPrice && 'input-error'" /></FormField>
        <FormField id="pf-stock" label="Stock" :error="errors.stock"><input id="pf-stock" v-model="form.stock" type="number" min="0" class="input" :class="errors.stock && 'input-error'" /></FormField>
        <FormField id="pf-low" label="Low-stock threshold"><input id="pf-low" v-model="form.lowStockThreshold" type="number" min="0" class="input" /></FormField>
        <div class="sm:col-span-2">
          <p class="mb-1.5 text-sm font-medium text-slate-700">Product images <span class="font-normal text-slate-400">({{ form.images.length }}/{{ MAX_IMAGES }})</span></p>
          <div class="grid grid-cols-3 gap-2 sm:grid-cols-6">
            <div v-for="(im, i) in form.images" :key="i" class="group relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
              <img :src="im" :alt="`Product image ${i + 1}`" class="h-full w-full object-cover" />
              <span v-if="i === 0" class="absolute left-1 top-1 rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">Main</span>
              <button v-else type="button" class="absolute bottom-1 left-1 flex h-7 items-center gap-1 rounded bg-white/90 px-1.5 text-[10px] font-semibold shadow-card" :aria-label="`Make image ${i + 1} the main image`" @click="makeMain(i)"><Star class="h-3 w-3" />Main</button>
              <button type="button" class="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-red-600 shadow-card" :aria-label="`Remove image ${i + 1}`" @click="removeImage(i)"><X class="h-4 w-4" /></button>
            </div>
            <label v-if="form.images.length < MAX_IMAGES" class="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate-300 text-xs text-slate-500 transition hover:border-blue-600 hover:text-blue-600">
              <Upload class="h-5 w-5" />{{ uploading ? 'Processing…' : 'Upload' }}
              <input type="file" accept="image/*" multiple class="sr-only" :disabled="uploading" @change="onFiles" />
            </label>
          </div>
          <div class="mt-2 flex gap-2"><input v-model="form.urlInput" class="input" placeholder="…or paste an image URL (https://… or /products/a.jpg)" aria-label="Image URL" @keydown.enter.prevent="addUrl" /><button type="button" class="btn-secondary" @click="addUrl">Add</button></div>
          <p v-if="imgError" class="mt-1 text-xs font-medium text-red-600" role="alert">{{ imgError }}</p>
          <p v-else class="mt-1 text-xs text-slate-500">JPG, PNG or WebP. Uploaded images are resized to 800px and saved in this browser (no server). The first image is the main one. With no images, an illustration is generated.</p>
        </div>
        <FormField id="pf-col" label="Colors" hint="Format: Name:#hex, Name:#hex"><input id="pf-col" v-model="form.colors" class="input" /></FormField>
        <FormField id="pf-war" label="Warranty"><input id="pf-war" v-model="form.warranty" class="input" /></FormField>
        <FormField id="pf-desc" label="Description" class="sm:col-span-2"><textarea id="pf-desc" v-model="form.description" rows="3" class="input py-2"></textarea></FormField>
        <FormField id="pf-spec" label="Specifications (Label: Value per line)" class="sm:col-span-2"><textarea id="pf-spec" v-model="form.specs" rows="4" class="input py-2"></textarea></FormField>
        <div class="flex flex-wrap gap-4 sm:col-span-2"><label class="flex items-center gap-2 text-sm"><input v-model="form.featured" type="checkbox" class="h-4 w-4" />Featured</label><label class="flex items-center gap-2 text-sm"><input v-model="form.bestSelling" type="checkbox" class="h-4 w-4" />Best selling</label><label class="flex items-center gap-2 text-sm"><input v-model="form.newArrival" type="checkbox" class="h-4 w-4" />New arrival</label></div>
      </form>
      <template #footer><button class="btn-ghost" @click="open = false">Cancel</button><button class="btn-primary" type="submit" form="pform">Save product</button></template>
    </Modal>
    <ConfirmDialog :model-value="!!del" title="Delete product" :message="`Delete “${del?.name}”? This cannot be undone.`" confirm-text="Delete" @update:model-value="del = null" @confirm="remove" />
  </div>
</template>
