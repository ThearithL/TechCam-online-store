<script setup>
import { ref, computed } from 'vue'
import { PackageX } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import OrderDetailBody from '@/components/orders/OrderDetailBody.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useOrderStore } from '@/stores/orders'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
const route = useRoute(), os = useOrderStore(), auth = useAuthStore(), toast = useToast(), { t } = useI18n(), confirm = ref(false)
const order = computed(() => { const o = os.byId(route.params.id); return o && o.userId === auth.user?.id ? o : null })
const cancel = () => { if (order.value && os.cancelOwn(order.value.id, auth.user?.id)) toast.push(t('toast.cancelled')) }
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('myOrders'), to: '/orders' }, { label: route.params.id }]" />
    <EmptyState v-if="!order" :icon="PackageX" :title="t('order.notFound')"><RouterLink to="/orders" class="btn-primary">{{ t('myOrders') }}</RouterLink></EmptyState>
    <template v-else>
      <OrderDetailBody :order="order" />
      <div v-if="order.status === 'pending'" class="mt-4"><button class="btn-danger" @click="confirm = true">{{ t('cancelOrder') }}</button></div>
      <ConfirmDialog v-model="confirm" :title="t('cancelOrder')" :message="t('cancelOrder.confirm')" :confirm-text="t('cancelOrder')" @confirm="cancel" />
    </template>
  </div>
</template>
