<script setup>
import { ref, computed } from 'vue'
import { ClipboardList } from 'lucide-vue-next'
import EmptyState from '@/components/common/EmptyState.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import SelectInput from '@/components/common/SelectInput.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useOrderStore, STATUSES } from '@/stores/orders'
import { useAuthStore } from '@/stores/auth'
import SafeImage from '@/components/common/SafeImage.vue'
import { useProductStore } from '@/stores/products'
import { useI18n } from '@/composables/useI18n'
const ps = useProductStore(), os = useOrderStore(), auth = useAuthStore(), { t, date, money } = useI18n(), status = ref('')
const list = computed(() => os.byUser(auth.user?.id).filter((o) => !status.value || o.status === status.value))
const options = computed(() => [{ value: '', label: t('all') }, ...STATUSES.map((s) => ({ value: s, label: t('status.' + s) }))])
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('myOrders') }]" />
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3"><h1 class="text-3xl font-bold">{{ t('myOrders') }}</h1><div class="w-48"><SelectInput v-model="status" :options="options" :label="t('status')" /></div></div>
    <EmptyState v-if="!list.length" :icon="ClipboardList" :title="t('noOrders')" :text="t('noOrders.sub')"><RouterLink to="/shop" class="btn-primary">{{ t('shopNow') }}</RouterLink></EmptyState>
    <div v-else class="space-y-3">
      <article v-for="o in list" :key="o.id" class="card p-4 sm:p-5">
        <div class="flex flex-wrap items-center justify-between gap-2"><div><p class="font-bold">{{ o.id }}</p><p class="text-xs text-slate-500">{{ date(o.createdAt) }} · {{ t('pay.' + o.paymentMethod) }}</p></div><StatusBadge :status="o.status" /></div>
        <div class="mt-3 flex items-center justify-between gap-3">
          <div class="flex -space-x-2"><SafeImage v-for="(i, k) in o.items.slice(0, 4)" :key="k" :src="ps.byId(i.productId)?.images[0]" :alt="i.name" class="h-12 w-12 rounded-lg border-2 border-white bg-slate-50 object-contain" /></div>
          <div class="text-right"><p class="font-bold tabular-nums">{{ money(o.total) }}</p><RouterLink :to="`/orders/${o.id}`" class="text-sm font-semibold text-blue-600 hover:underline">{{ t('viewDetails') }}</RouterLink></div>
        </div>
      </article>
    </div>
  </div>
</template>
