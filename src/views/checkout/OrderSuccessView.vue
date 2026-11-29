<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2, Copy, PackageX } from 'lucide-vue-next'
import EmptyState from '@/components/common/EmptyState.vue'
import OrderSummary from '@/components/checkout/OrderSummary.vue'
import { useOrderStore } from '@/stores/orders'
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
const route = useRoute(), os = useOrderStore(), ps = useProductStore(), auth = useAuthStore(), toast = useToast(), { t } = useI18n()
const order = computed(() => { const o = os.byId(route.params.orderId); return o && o.userId === auth.user?.id ? o : null })
const items = computed(() => order.value?.items.map((i) => ({ image: ps.byId(i.productId)?.images[0], name: i.name, color: i.color, qty: i.qty, price: i.unitPrice })))
async function copy() { try { await navigator.clipboard.writeText(order.value.id); toast.push(t('toast.copied')) } catch { toast.push(order.value.id, 'info', 6000) } }
</script>
<template>
  <div class="container-x py-10">
    <EmptyState v-if="!order" :icon="PackageX" :title="t('order.notFound')"><RouterLink to="/orders" class="btn-primary">{{ t('myOrders') }}</RouterLink></EmptyState>
    <div v-else class="mx-auto max-w-2xl">
      <div class="text-center">
        <CheckCircle2 class="mx-auto h-20 w-20 text-green-600" />
        <h1 class="mt-3 text-3xl font-bold">{{ t('success.title') }}</h1>
        <p class="mt-1 text-slate-500">{{ t('success.sub') }}</p>
        <p class="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 font-mono text-sm font-bold">{{ order.id }}<button class="text-blue-600" :aria-label="t('copy')" @click="copy"><Copy class="h-4 w-4" /></button></p>
        <p class="mt-2 text-sm text-slate-500">{{ t('del.' + order.deliveryMethod + '.eta') }}</p>
      </div>
      <div class="card mt-6 p-5"><OrderSummary :items="items" :totals="order" /></div>
      <div class="mt-6 flex flex-wrap justify-center gap-3"><RouterLink :to="`/orders/${order.id}`" class="btn-primary">{{ t('viewOrder') }}</RouterLink><RouterLink to="/shop" class="btn-secondary">{{ t('continueShopping') }}</RouterLink></div>
    </div>
  </div>
</template>
