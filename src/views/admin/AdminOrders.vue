<script setup>
import { ref, computed } from 'vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import { useOrderStore, STATUSES } from '@/stores/orders'
import { useI18n } from '@/composables/useI18n'
const os = useOrderStore(), { t, date, money } = useI18n(), status = ref(''), q = ref('')
const list = computed(() => [...os.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).filter((o) => (!status.value || o.status === status.value) && (!q.value || `${o.id} ${o.customer.name}`.toLowerCase().includes(q.value.toLowerCase()))))
</script>
<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2"><select v-model="status" class="input max-w-[12rem]" aria-label="Filter by status"><option value="">All orders</option><option v-for="s in STATUSES" :key="s" :value="s">{{ t('status.' + s) }}</option></select><input v-model="q" class="input max-w-xs" placeholder="Search orders…" aria-label="Search orders" /></div>
    <div class="card overflow-x-auto"><table class="table-x"><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Status</th><th class="text-right">Total</th><th></th></tr></thead>
      <tbody><tr v-for="o in list" :key="o.id"><td class="font-semibold">{{ o.id }}</td><td>{{ o.customer.name }}</td><td>{{ date(o.createdAt) }}</td><td><StatusBadge :status="o.status" /></td><td class="text-right tabular-nums">{{ money(o.total) }}</td><td><RouterLink :to="`/admin/orders/${o.id}`" class="font-semibold text-blue-600 hover:underline">View Details</RouterLink></td></tr>
        <tr v-if="!list.length"><td colspan="6" class="py-10 text-center text-slate-500">No orders found.</td></tr></tbody></table></div>
  </div>
</template>
