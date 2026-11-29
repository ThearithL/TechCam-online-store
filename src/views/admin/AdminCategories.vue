<script setup>
import { ref, reactive } from 'vue'
import { Pencil, Trash2, Plus, Tags } from 'lucide-vue-next'
import Modal from '@/components/common/Modal.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import FormField from '@/components/common/FormField.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import ImageUploader from '@/components/admin/ImageUploader.vue'
import { useCategoryStore } from '@/stores/categories'
import { useToast } from '@/composables/useToast'
const cs = useCategoryStore(), toast = useToast()
const open = ref(false), editing = ref(null), del = ref(null), err = ref(''), f = reactive({ en: '', km: '', description: '', image: '' })
function openForm(c) { editing.value = c; err.value = ''; Object.assign(f, c ? { en: c.name.en, km: c.name.km, description: c.description.en, image: c.image } : { en: '', km: '', description: '', image: '' }); open.value = true }
function save() {
  const r = editing.value ? cs.update(editing.value.id, f) : cs.add(f)
  if (!r.ok) { err.value = r.message; if (!r.errors) toast.push(r.message, 'error', 7000); return }
  toast.push(editing.value ? 'Category updated' : 'Category added'); open.value = false
}
function remove() { const r = cs.remove(del.value.id); toast.push(r.ok ? 'Category deleted' : `Cannot delete: ${r.message}`, r.ok ? 'success' : 'error', 5000) }
</script>
<template>
  <div class="space-y-4">
    <div class="flex justify-end"><button class="btn-primary" @click="openForm(null)"><Plus class="h-4 w-4" />Add Category</button></div>
    <EmptyState v-if="!cs.categories.length" :icon="Tags" title="No categories yet" text="Create categories to organise your products. They appear on the homepage, menu and shop filters." compact />
    <div v-else class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Image</th><th>Name</th><th>Khmer name</th><th>Products</th><th class="text-right">Actions</th></tr></thead>
      <tbody><tr v-for="c in cs.categories" :key="c.id"><td><SafeImage :src="c.image" :alt="c.name.en" class="h-12 w-12 rounded-lg object-cover" /></td><td class="font-medium">{{ c.name.en }}</td><td>{{ c.name.km }}</td><td>{{ cs.countFor(c.id) }}</td>
        <td class="text-right"><button class="icon-btn !h-9 !w-9 text-blue-600" :aria-label="`Edit ${c.name.en}`" @click="openForm(c)"><Pencil class="h-4 w-4" /></button><button class="icon-btn !h-9 !w-9 text-red-600" :aria-label="`Delete ${c.name.en}`" @click="del = c"><Trash2 class="h-4 w-4" /></button></td></tr></tbody></table></div>
    <Modal v-model="open" :title="editing ? 'Edit category' : 'Add category'">
      <form id="cform" class="space-y-4" novalidate @submit.prevent="save">
        <FormField id="cf-en" label="Name (English)" :error="err"><input id="cf-en" v-model="f.en" class="input" :class="err && 'input-error'" /></FormField>
        <FormField id="cf-km" label="Name (Khmer)" hint="Optional. Falls back to the English name."><input id="cf-km" v-model="f.km" class="input" /></FormField>
        <FormField id="cf-d" label="Description"><textarea id="cf-d" v-model="f.description" rows="3" class="input py-2"></textarea></FormField>
        <ImageUploader v-model="f.image" preset="category" label="Category image" hint="Optional. Shown on category cards." />
      </form>
      <template #footer><button class="btn-ghost" @click="open = false">Cancel</button><button class="btn-primary" type="submit" form="cform">Save</button></template>
    </Modal>
    <ConfirmDialog :model-value="!!del" title="Delete category" :message="`Delete “${del?.name.en}”?`" confirm-text="Delete" @update:model-value="del = null" @confirm="remove" />
  </div>
</template>
