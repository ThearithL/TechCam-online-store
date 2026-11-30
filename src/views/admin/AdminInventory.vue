<script setup>
import { ref, computed } from 'vue'
import { AlertTriangle } from 'lucide-vue-next'
import SafeImage from '@/components/common/SafeImage.vue'
import { useProductStore } from '@/stores/products'
import { useAdminStore } from '@/stores/admin'
import { useToast } from '@/composables/useToast'
const ps = useProductStore(), admin = useAdminStore(), toast = useToast(), filter = ref('all')
const list = computed(() => ps.products.filter((p) => filter.value === 'all' || (filter.value === 'low' && p.stock > 0 && p.stock <= p.lowStockThreshold) || (filter.value === 'out' && p.stock < 1)))
function setStock(p, v, el) { const r = ps.setStock(p.id, v); if (!r.ok) { toast.push(r.message, 'error'); if (el) el.value = p.stock; return } toast.push(`Stock updated: ${p.name}`) }
</script>
<template>
  <div class="space-y-4">
    <div v-if="admin.lowStock.length || admin.outOfStock.length" class="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"><AlertTriangle class="mt-0.5 h-4 w-4 shrink-0" />{{ admin.lowStock.length }} low stock · {{ admin.outOfStock.length }} out of stock</div>
    <div class="flex gap-1"><button v-for="f in [['all', 'All'], ['low', 'Low stock'], ['out', 'Out of stock']]" :key="f[0]" :class="['btn btn-sm', filter === f[0] ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200']" @click="filter = f[0]">{{ f[1] }}</button></div>
    <div class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Product</th><th>Sold</th><th>Status</th><th>Quantity</th></tr></thead>
      <tbody><tr v-for="p in list" :key="p.id"><td class="bg-white min-w-[220px]"><div class="flex items-center gap-3"><SafeImage :src="p.images[0]" :alt="p.name" class="h-10 w-10 rounded-md object-contain" /><span class="font-medium">{{ p.name }}</span></div></td><td>{{ p.sold }}</td>
        <td><span :class="['badge', p.stock < 1 ? 'bg-red-100 text-red-700' : p.stock <= p.lowStockThreshold ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-700']">{{ p.stock < 1 ? 'Out of Stock' : p.stock <= p.lowStockThreshold ? 'Low Stock' : 'In Stock' }}</span></td>
        <td><input :value="p.stock" type="number" min="0" class="input w-24" :aria-label="`Stock for ${p.name}`" @change="setStock(p, $event.target.value, $event.target)" /></td></tr>
        <tr v-if="!list.length"><td colspan="4" class="py-10 text-center text-slate-500">{{ ps.products.length ? 'Nothing here.' : 'No products yet.' }}</td></tr></tbody></table></div>
  </div>
</template>
