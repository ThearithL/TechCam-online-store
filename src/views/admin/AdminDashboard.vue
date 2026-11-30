<script setup>
import { ref, computed } from 'vue'
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-vue-next'
import SalesChart from '@/components/admin/SalesChart.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import { useAdminStore } from '@/stores/admin'
import { useI18n } from '@/composables/useI18n'
const admin = useAdminStore(), { date, money } = useI18n(), days = ref(7)
const data = computed(() => admin.series(days.value))
const cards = computed(() => [['Total Products', admin.stats.products, Package], ['Total Orders', admin.stats.orders, ShoppingBag], ['Total Customers', admin.stats.customers, Users], ['Total Revenue', money(admin.stats.revenue), DollarSign]])
</script>
<template>
  <div class="space-y-6">
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div v-for="c in cards" :key="c[0]" class="card flex items-center gap-3 p-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><component :is="c[2]" class="h-5 w-5" /></span><div class="min-w-0"><p class="text-xs text-slate-500">{{ c[0] }}</p><p class="truncate text-xl font-bold tabular-nums">{{ c[1] }}</p></div></div>
    </div>
    <div v-if="admin.lowStock.length || admin.outOfStock.length" class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{{ admin.lowStock.length }} product(s) low on stock and {{ admin.outOfStock.length }} out of stock. <RouterLink to="/admin/inventory" class="font-semibold underline">Open inventory</RouterLink></div>
    <div class="grid gap-6 lg:grid-cols-3">
      <section class="card p-4 lg:col-span-2">
        <div class="mb-3 flex items-center justify-between"><h2 class="font-bold">Sales overview</h2><div class="flex gap-1"><button v-for="d in [7, 30]" :key="d" :class="['btn-sm btn rounded-lg', days === d ? 'bg-blue-600 text-white' : 'bg-slate-100']" @click="days = d">{{ d }}d</button></div></div>
        <SalesChart :data="data" />
      </section>
      <section class="card p-4"><h2 class="mb-3 font-bold">Popular products</h2>
        <p v-if="!admin.popular.length" class="py-6 text-center text-sm text-slate-500">No sales yet.</p>
        <ul v-else class="space-y-3"><li v-for="p in admin.popular" :key="p.id" class="flex items-center gap-3"><SafeImage :src="p.images[0]" :alt="p.name" class="h-10 w-10 rounded-md bg-slate-50 object-contain" /><span class="min-w-0 flex-1 truncate text-sm">{{ p.name }}</span><span class="text-xs text-slate-500">{{ p.sold }} sold</span></li></ul>
      </section>
    </div>
    <section class="card overflow-hidden"><h2 class="p-4 font-bold">Recent orders</h2>
      <div class="overflow-x-auto"><table class="table-x"><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Status</th><th class="text-right">Total</th></tr></thead>
        <tbody><tr v-if="!admin.recentOrders.length"><td colspan="5" class="py-8 text-center text-slate-500">No orders yet.</td></tr><tr v-for="o in admin.recentOrders" :key="o.id"><td><RouterLink :to="`/admin/orders/${o.id}`" class="font-semibold text-blue-600 hover:underline">{{ o.id }}</RouterLink></td><td>{{ o.customer.name }}</td><td>{{ date(o.createdAt) }}</td><td><StatusBadge :status="o.status" /></td><td class="text-right tabular-nums">{{ money(o.total) }}</td></tr></tbody></table></div>
    </section>
  </div>
</template>
