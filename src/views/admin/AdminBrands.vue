<script setup>
import { ref, reactive } from 'vue'
import { Pencil, Trash2, Plus, BadgeCheck, Images } from 'lucide-vue-next'
import { fileToDataUrl, PRESETS } from '@/utils/imageUpload'
import { slugify } from '@/utils/ids'
import Modal from '@/components/common/Modal.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import FormField from '@/components/common/FormField.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import ImageUploader from '@/components/admin/ImageUploader.vue'
import { useBrandStore } from '@/stores/brands'
import { useToast } from '@/composables/useToast'
const bs = useBrandStore(), toast = useToast()
const open = ref(false), editing = ref(null), del = ref(null), err = ref(''), f = reactive({ name: '', logo: '' })
function openForm(b) { editing.value = b; err.value = ''; Object.assign(f, b ? { name: b.name, logo: b.logo } : { name: '', logo: '' }); open.value = true }
function save() {
  const r = editing.value ? bs.update(editing.value.id, f) : bs.add(f)
  if (!r.ok) { err.value = r.errors?.name || ''; if (!r.errors) toast.push(r.message, 'error', 7000); return }
  toast.push(editing.value ? 'Brand updated' : 'Brand added'); open.value = false
}
// Bulk logos: each image file is matched to a brand by file name (asus.png -> ASUS).
async function bulkLogos(e) {
  const files = [...e.target.files]; e.target.value = ''
  let done = 0, miss = []
  for (const f of files) {
    const key = slugify(f.name.replace(/\.[^.]+$/, ''))
    const b = bs.brands.find((x) => x.slug === key || slugify(x.name) === key)
    if (!b) { miss.push(f.name); continue }
    try { const r = bs.update(b.id, { name: b.name, logo: await fileToDataUrl(f, PRESETS.logo) }); if (r.ok) done++; else { toast.push(r.message, 'error', 7000); break } } catch (err) { miss.push(`${f.name} (${err.message})`) }
  }
  toast.push(`Updated ${done} logo(s)` + (miss.length ? `. No match: ${miss.join(', ')}` : ''), miss.length ? 'info' : 'success', 7000)
}
function remove() { const r = bs.remove(del.value.id); toast.push(r.ok ? 'Brand deleted' : `Cannot delete: ${r.message}`, r.ok ? 'success' : 'error', 5000) }
</script>
<template>
  <div class="space-y-4">
    <div class="flex justify-end gap-2"><label class="btn-secondary cursor-pointer"><Images class="h-4 w-4" />Upload logos (bulk)<input type="file" accept="image/*" multiple class="sr-only" @change="bulkLogos" /></label><button class="btn-primary" @click="openForm(null)"><Plus class="h-4 w-4" />Add Brand</button></div>
    <EmptyState v-if="!bs.brands.length" :icon="BadgeCheck" title="No brands yet" text="Add brands (and optional logos) to assign them to products. They appear on the homepage and as shop filters." compact />
    <div v-else class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Logo</th><th>Name</th><th>Products</th><th class="text-right">Actions</th></tr></thead>
      <tbody><tr v-for="b in bs.brands" :key="b.id"><td><SafeImage :src="b.logo" :alt="b.name" class="h-12 w-12 rounded-lg bg-slate-50 object-contain" /></td><td class="font-medium">{{ b.name }}</td><td>{{ bs.countFor(b.id) }}</td>
        <td class="text-right"><button class="icon-btn !h-9 !w-9 text-blue-600" :aria-label="`Edit ${b.name}`" @click="openForm(b)"><Pencil class="h-4 w-4" /></button><button class="icon-btn !h-9 !w-9 text-red-600" :aria-label="`Delete ${b.name}`" @click="del = b"><Trash2 class="h-4 w-4" /></button></td></tr></tbody></table></div>
    <Modal v-model="open" :title="editing ? 'Edit brand' : 'Add brand'">
      <form id="bform" class="space-y-4" novalidate @submit.prevent="save">
        <FormField id="bf-name" label="Brand name" :error="err"><input id="bf-name" v-model="f.name" class="input" :class="err && 'input-error'" /></FormField>
        <ImageUploader v-model="f.logo" preset="logo" label="Logo" hint="Optional. Without a logo the brand name is shown as text." />
      </form>
      <template #footer><button class="btn-ghost" @click="open = false">Cancel</button><button class="btn-primary" type="submit" form="bform">Save</button></template>
    </Modal>
    <ConfirmDialog :model-value="!!del" title="Delete brand" :message="`Delete “${del?.name}”?`" confirm-text="Delete" @update:model-value="del = null" @confirm="remove" />
  </div>
</template>
