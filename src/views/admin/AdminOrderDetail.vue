<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import OrderDetailBody from '@/components/orders/OrderDetailBody.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import { useOrderStore } from '@/stores/orders'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
const route = useRoute(), os = useOrderStore(), toast = useToast(), { t } = useI18n()
const order = computed(() => os.byId(route.params.id)), next = ref(''), confirm = ref(false)
const options = computed(() => (order.value ? os.nextStatuses(order.value) : []))
const canPay = computed(() => !!order.value && order.value.status !== 'cancelled' && order.value.paymentStatus !== 'paid')
function markPaid() { if (os.markPaid(order.value.id)) toast.push('Payment marked as received') }
function apply(s) { if (os.updateStatus(order.value.id, s)) { toast.push(`Status updated to ${t('status.' + s)}`); next.value = '' } }
</script>
<template>
  <div>
    <RouterLink to="/admin/orders" class="mb-4 inline-block text-sm font-semibold text-blue-600 hover:underline">← All orders</RouterLink>
    <p v-if="!order" class="card p-8 text-center text-slate-500">Order not found.</p>
    <template v-else>
      <OrderDetailBody :order="order" />
      <div v-if="canPay" class="card mt-4 flex flex-wrap items-center gap-2 p-4"><p class="text-sm font-medium">Payment not received yet</p><button class="btn-secondary ml-auto" @click="markPaid">Mark as paid</button></div>
      <div v-if="options.length" class="card mt-4 flex flex-wrap items-center gap-2 p-4">
        <label for="ns" class="text-sm font-medium">Update status</label>
        <select id="ns" v-model="next" class="input max-w-[12rem]"><option value="" disabled>Select…</option><option v-for="s in options.filter((x) => x !== 'cancelled')" :key="s" :value="s">{{ t('status.' + s) }}</option></select>
        <button class="btn-primary" :disabled="!next" @click="apply(next)">Update</button>
        <button v-if="options.includes('cancelled')" class="btn-danger ml-auto" @click="confirm = true">Cancel order</button>
      </div>
      <ConfirmDialog v-model="confirm" title="Cancel order" message="Cancel this order? Stock will be restored." confirm-text="Cancel order" @confirm="apply('cancelled')" />
    </template>
  </div>
</template>
