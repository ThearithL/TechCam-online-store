<script setup>
import { ref, reactive, computed } from 'vue'
import { Pencil, Trash2, Plus, ImageIcon, ArrowUp, ArrowDown } from 'lucide-vue-next'
import Modal from '@/components/common/Modal.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import FormField from '@/components/common/FormField.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import ImageUploader from '@/components/admin/ImageUploader.vue'
import { useBannerStore } from '@/stores/banners'
import { useCategoryStore } from '@/stores/categories'
import { useBrandStore } from '@/stores/brands'
import { useToast } from '@/composables/useToast'
import { BANNER_THEMES } from '@/services/bannerService'
import { THEME_CLASS } from '@/utils/banner'
const bs = useBannerStore(), cs = useCategoryStore(), brs = useBrandStore(), toast = useToast()
const tab = ref('hero'), open = ref(false), editing = ref(null), del = ref(null), errors = reactive({})
const blank = () => ({ type: tab.value, tag: '', title: '', subtitle: '', buttonText: '', link: '', image: '', theme: 'blue', active: true })
const f = reactive(blank())
const list = computed(() => bs.ofType(tab.value))
const links = computed(() => [{ v: '/shop', l: 'Shop (all products)' }, { v: '/shop?discount=1', l: 'Deals' }, ...cs.categories.map((c) => ({ v: `/shop?category=${c.id}`, l: `Category: ${c.name.en}` })), ...brs.brands.map((b) => ({ v: `/shop?brand=${b.id}`, l: `Brand: ${b.name}` }))])
const clear = () => Object.keys(errors).forEach((k) => delete errors[k])
function openForm(b) { editing.value = b; clear(); Object.assign(f, b ? { ...b } : blank()); open.value = true }
function save() {
  const r = editing.value ? bs.update(editing.value.id, { ...f }) : bs.add({ ...f })
  clear()
  if (!r.ok) { Object.assign(errors, r.errors || {}); if (!r.errors) toast.push(r.message, 'error', 7000); return }
  toast.push(editing.value ? 'Banner updated' : 'Banner added'); open.value = false
}
function toggle(b) { const r = bs.setActive(b.id, !b.active); if (!r.ok) toast.push(r.message, 'error') }
const move = (b, d) => { const r = bs.move(b.id, d); if (!r.ok) toast.push(r.message, 'error') }
function remove() { const r = bs.remove(del.value.id); toast.push(r.ok ? 'Banner deleted' : r.message, r.ok ? 'success' : 'error') }
</script>
<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <div class="flex gap-1" role="tablist"><button v-for="x in [['hero', 'Hero slider'], ['promo', 'Promotional banners']]" :key="x[0]" role="tab" :aria-selected="tab === x[0]" :class="['btn btn-sm', tab === x[0] ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white']" @click="tab = x[0]">{{ x[1] }} ({{ bs.ofType(x[0]).length }})</button></div>
      <button class="btn-primary ml-auto" @click="openForm(null)"><Plus class="h-4 w-4" />Add banner</button>
    </div>
    <EmptyState v-if="!list.length" :icon="ImageIcon" :title="tab === 'hero' ? 'No hero slides yet' : 'No promotional banners yet'" text="Banners you add and enable here are shown on the homepage immediately." compact />
    <div v-else class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Order</th><th>Image</th><th>Title</th><th>Link</th><th>Active</th><th class="text-right">Actions</th></tr></thead>
      <tbody><tr v-for="(b, i) in list" :key="b.id">
        <td class="whitespace-nowrap"><button class="icon-btn !h-8 !w-8" :disabled="i === 0" :aria-label="`Move ${b.title} up`" @click="move(b, -1)"><ArrowUp class="h-4 w-4" /></button><button class="icon-btn !h-8 !w-8" :disabled="i === list.length - 1" :aria-label="`Move ${b.title} down`" @click="move(b, 1)"><ArrowDown class="h-4 w-4" /></button></td>
        <td><div :class="['h-12 w-16 overflow-hidden rounded-lg bg-gradient-to-br', THEME_CLASS[b.theme]]"><SafeImage v-if="b.image" :src="b.image" :alt="b.title" class="h-full w-full bg-white object-contain" /></div></td>
        <td class="min-w-[180px] font-medium">{{ b.title }}<div v-if="b.subtitle" class="line-clamp-1 text-xs text-slate-500">{{ b.subtitle }}</div></td>
        <td class="max-w-[200px] truncate text-xs text-slate-500">{{ b.link || '—' }}</td>
        <td><label class="inline-flex cursor-pointer items-center gap-2 text-xs"><input type="checkbox" class="h-4 w-4" :checked="b.active" :aria-label="`${b.title} enabled`" @change="toggle(b)" />{{ b.active ? 'On' : 'Off' }}</label></td>
        <td class="text-right"><button class="icon-btn !h-9 !w-9 text-blue-600" :aria-label="`Edit ${b.title}`" @click="openForm(b)"><Pencil class="h-4 w-4" /></button><button class="icon-btn !h-9 !w-9 text-red-600" :aria-label="`Delete ${b.title}`" @click="del = b"><Trash2 class="h-4 w-4" /></button></td></tr></tbody></table></div>

    <Modal v-model="open" :title="editing ? 'Edit banner' : 'Add banner'" size="lg">
      <form id="bnform" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
        <FormField id="bn-type" label="Placement"><select id="bn-type" v-model="f.type" class="input"><option value="hero">Hero slider (top of homepage)</option><option value="promo">Promotional banner (mid page)</option></select></FormField>
        <FormField id="bn-theme" label="Colour theme"><select id="bn-theme" v-model="f.theme" class="input"><option v-for="t in BANNER_THEMES" :key="t" :value="t">{{ t[0].toUpperCase() + t.slice(1) }}</option></select></FormField>
        <FormField id="bn-title" label="Title" :error="errors.title" class="sm:col-span-2"><input id="bn-title" v-model="f.title" class="input" :class="errors.title && 'input-error'" /></FormField>
        <FormField id="bn-tag" label="Small tag (optional)"><input id="bn-tag" v-model="f.tag" class="input" /></FormField>
        <FormField id="bn-btn" label="Button text (optional)"><input id="bn-btn" v-model="f.buttonText" class="input" placeholder="Shop Now" /></FormField>
        <FormField id="bn-sub" label="Description (optional)" class="sm:col-span-2"><textarea id="bn-sub" v-model="f.subtitle" rows="2" class="input py-2"></textarea></FormField>
        <FormField id="bn-link" label="Link" :error="errors.link" hint="Pick a suggestion or type a path (/shop) or full URL. Empty = not clickable." class="sm:col-span-2"><input id="bn-link" v-model="f.link" list="bn-links" class="input" :class="errors.link && 'input-error'" /><datalist id="bn-links"><option v-for="l in links" :key="l.v" :value="l.v">{{ l.l }}</option></datalist></FormField>
        <ImageUploader v-model="f.image" preset="banner" label="Banner image" hint="Optional. Replace or remove it any time. Resized to fit browser storage." class="sm:col-span-2" />
        <label class="flex items-center gap-2 text-sm sm:col-span-2"><input v-model="f.active" type="checkbox" class="h-4 w-4" />Enabled (shown on the homepage)</label>
      </form>
      <template #footer><button class="btn-ghost" @click="open = false">Cancel</button><button class="btn-primary" type="submit" form="bnform">Save banner</button></template>
    </Modal>
    <ConfirmDialog :model-value="!!del" title="Delete banner" :message="`Delete “${del?.title}”?`" confirm-text="Delete" @update:model-value="del = null" @confirm="remove" />
  </div>
</template>
