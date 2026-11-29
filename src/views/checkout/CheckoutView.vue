<script setup>
import { ref, reactive, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Check, ShoppingCart } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import OrderSummary from '@/components/checkout/OrderSummary.vue'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useOrderStore } from '@/stores/orders'
import { useSettingsStore } from '@/stores/settings'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { req, isEmail, isPhone } from '@/utils/validators'
import { unitPrice } from '@/utils/pricing'
const router = useRouter(), cart = useCartStore(), auth = useAuthStore(), orders = useOrderStore(), st = useSettingsStore(), toast = useToast(), { t, money } = useI18n()
const PROVINCES = ['Phnom Penh', 'Banteay Meanchey', 'Battambang', 'Kampong Cham', 'Kampong Chhnang', 'Kampong Speu', 'Kampong Thom', 'Kampot', 'Kandal', 'Kep', 'Koh Kong', 'Kratie', 'Mondulkiri', 'Oddar Meanchey', 'Pailin', 'Preah Sihanouk', 'Preah Vihear', 'Prey Veng', 'Pursat', 'Ratanakiri', 'Siem Reap', 'Stung Treng', 'Svay Rieng', 'Takeo', 'Tboung Khmum']
const step = ref(1), method = ref('standard'), payment = ref('cod'), placing = ref(false), placed = ref(false)
const u = auth.user
const form = reactive({ name: u?.name || '', phone: u?.phone || '', email: u?.email || '', province: u?.address?.province || 'Phnom Penh', district: u?.address?.district || '', address: u?.address?.line || '', notes: '' })
const errors = reactive({})
const rules = { name: (v) => (req(v) ? '' : 'err.required'), phone: (v) => (isPhone(v) ? '' : 'err.phone'), email: (v) => (isEmail(v) ? '' : 'err.email'), province: (v) => (req(v) ? '' : 'err.required'), district: (v) => (req(v) ? '' : 'err.required'), address: (v) => (req(v) ? '' : 'err.required') }
const check = (k) => { errors[k] = rules[k](form[k]) }
const msg = (k) => (errors[k] ? t(errors[k]) : '')
const items = computed(() => cart.lines.map((l) => ({ image: l.product.images[0], name: l.product.name, color: l.color, qty: l.qty, price: unitPrice(l.product) })))
const totals = computed(() => cart.totals(method.value))
const fee = (m) => (m === 'express' ? st.settings.deliveryFees.express : cart.totals('standard').subtotal - cart.totals('standard').discount >= st.settings.freeShippingThreshold ? 0 : st.settings.deliveryFees.standard)
onMounted(() => { if (cart.checkStock()) toast.push(t('toast.cartAdjusted'), 'warning') })
watch(() => cart.lines.length, (n) => { if (!n && !placed.value) router.replace('/cart') })

function validateShipping() {
  let ok = true
  for (const k of Object.keys(rules)) { check(k); if (errors[k]) ok = false }
  if (!ok) nextTick(() => document.querySelector('[aria-invalid="true"]')?.focus())
  return ok
}
function next() { if (step.value === 1 && !validateShipping()) return; step.value++; window.scrollTo({ top: 0, behavior: 'smooth' }) }
function place() {
  if (!validateShipping()) { step.value = 1; return }
  if (cart.checkStock()) { toast.push(t('toast.cartAdjusted'), 'warning'); return }
  placing.value = true
  const r = orders.create({ user: auth.user, customer: { ...form }, lines: cart.lines.map((l) => ({ productId: l.productId, color: l.color, qty: l.qty })), method: method.value, payment: payment.value })
  placing.value = false
  if (!r.ok) { toast.push(r.error === 'stock' || r.error === 'missing' ? t('toast.cartAdjusted') : r.message || t('toast.out'), 'error', 6000); cart.checkStock(); return }
  placed.value = true
  cart.clear()
  router.replace(`/order-success/${r.order.id}`)
}
const steps = ['shipping', 'payment', 'confirm']
</script>
<template>
  <div class="container-x py-6">
    <h1 class="mb-5 text-3xl font-bold">{{ t('checkoutTitle') }}</h1>
    <EmptyState v-if="!cart.lines.length" :icon="ShoppingCart" :title="t('emptyCart')"><RouterLink to="/shop" class="btn-primary">{{ t('shopNow') }}</RouterLink></EmptyState>
    <template v-else>
      <ol class="mb-6 flex items-center" aria-label="Checkout steps">
        <li v-for="(s, i) in steps" :key="s" :class="['flex items-center', i < 2 && 'flex-1']">
          <span :class="['flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold', step > i + 1 ? 'bg-green-600 text-white' : step === i + 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500']"><Check v-if="step > i + 1" class="h-4 w-4" /><template v-else>{{ i + 1 }}</template></span>
          <span :class="['ml-2 hidden text-sm font-semibold sm:block', step === i + 1 ? 'text-navy-900' : 'text-slate-400']">{{ t(s) }}</span>
          <span v-if="i < 2" :class="['mx-3 h-0.5 flex-1', step > i + 1 ? 'bg-green-600' : 'bg-slate-200']"></span>
        </li>
      </ol>
      <div class="grid gap-6 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <form v-if="step === 1" class="card space-y-4 p-4 sm:p-6" novalidate @submit.prevent="next">
            <h2 class="text-lg font-bold">{{ t('shippingInfo') }}</h2>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField id="c-name" :label="t('fullName')" :error="msg('name')"><input id="c-name" v-model="form.name" class="input" :class="errors.name && 'input-error'" :aria-invalid="!!errors.name" autocomplete="name" @blur="check('name')" /></FormField>
              <FormField id="c-phone" :label="t('phone')" :error="msg('phone')"><input id="c-phone" v-model="form.phone" type="tel" placeholder="012 345 678" class="input" :class="errors.phone && 'input-error'" :aria-invalid="!!errors.phone" autocomplete="tel" @blur="check('phone')" /></FormField>
              <FormField id="c-email" :label="t('email')" :error="msg('email')" class="sm:col-span-2"><input id="c-email" v-model="form.email" type="email" class="input" :class="errors.email && 'input-error'" :aria-invalid="!!errors.email" autocomplete="email" @blur="check('email')" /></FormField>
              <FormField id="c-prov" :label="t('province')" :error="msg('province')"><select id="c-prov" v-model="form.province" class="input"><option v-for="p in PROVINCES" :key="p">{{ p }}</option></select></FormField>
              <FormField id="c-dist" :label="t('district')" :error="msg('district')"><input id="c-dist" v-model="form.district" class="input" :class="errors.district && 'input-error'" :aria-invalid="!!errors.district" @blur="check('district')" /></FormField>
              <FormField id="c-addr" :label="t('address')" :error="msg('address')" class="sm:col-span-2"><input id="c-addr" v-model="form.address" class="input" :class="errors.address && 'input-error'" :aria-invalid="!!errors.address" autocomplete="street-address" @blur="check('address')" /></FormField>
              <FormField id="c-notes" :label="t('notes')" class="sm:col-span-2"><textarea id="c-notes" v-model="form.notes" rows="3" class="input py-2"></textarea></FormField>
            </div>
            <button class="btn-primary btn-lg w-full sm:w-auto" type="submit">{{ t('next') }}</button>
          </form>

          <div v-else-if="step === 2" class="card space-y-6 p-4 sm:p-6">
            <fieldset><legend class="mb-3 text-lg font-bold">{{ t('deliveryMethod') }}</legend>
              <div class="grid gap-3 sm:grid-cols-2">
                <label v-for="m in ['standard', 'express']" :key="m" :class="['flex cursor-pointer items-start gap-3 rounded-xl border p-4', method === m ? 'border-blue-600 bg-blue-50' : 'border-slate-200']"><input v-model="method" type="radio" name="del" :value="m" class="mt-1 h-4 w-4 text-blue-600" /><span><span class="block font-semibold">{{ t('del.' + m) }}</span><span class="block text-xs text-slate-500">{{ t('del.' + m + '.eta') }}</span><span class="mt-1 block text-sm font-bold">{{ fee(m) ? money(fee(m)) : t('free') }}</span></span></label>
              </div>
            </fieldset>
            <fieldset><legend class="mb-3 text-lg font-bold">{{ t('paymentMethod') }}</legend>
              <div class="grid gap-3 sm:grid-cols-3">
                <label v-for="p in ['cod', 'bank', 'other']" :key="p" :class="['flex cursor-pointer items-center gap-3 rounded-xl border p-4', payment === p ? 'border-blue-600 bg-blue-50' : 'border-slate-200']"><input v-model="payment" type="radio" name="pay" :value="p" class="h-4 w-4 text-blue-600" /><span class="text-sm font-semibold">{{ t('pay.' + p) }}</span></label>
              </div>
            </fieldset>
            <div class="flex gap-2"><button class="btn-ghost" @click="step = 1">{{ t('back') }}</button><button class="btn-primary btn-lg" @click="next">{{ t('next') }}</button></div>
          </div>

          <div v-else class="card space-y-5 p-4 sm:p-6">
            <h2 class="text-lg font-bold">{{ t('reviewOrder') }}</h2>
            <div class="grid gap-4 text-sm sm:grid-cols-2">
              <div class="rounded-lg bg-slate-50 p-3"><p class="mb-1 flex justify-between font-semibold">{{ t('shippingInfo') }}<button class="text-xs text-blue-600" @click="step = 1">{{ t('edit') }}</button></p><p>{{ form.name }}</p><p class="text-slate-600">{{ form.phone }} · {{ form.email }}</p><p class="text-slate-600">{{ form.address }}, {{ form.district }}, {{ form.province }}</p></div>
              <div class="rounded-lg bg-slate-50 p-3"><p class="mb-1 flex justify-between font-semibold">{{ t('deliveryMethod') }} / {{ t('paymentMethod') }}<button class="text-xs text-blue-600" @click="step = 2">{{ t('edit') }}</button></p><p>{{ t('del.' + method) }}</p><p>{{ t('pay.' + payment) }}</p></div>
            </div>
            <div class="flex gap-2"><button class="btn-ghost" @click="step = 2">{{ t('back') }}</button><button class="btn-primary btn-lg" :disabled="placing" @click="place">{{ t('placeOrder') }}</button></div>
          </div>
        </div>
        <aside class="card h-fit p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 class="mb-4 text-lg font-bold">{{ t('orderSummary') }}</h2>
          <OrderSummary :items="items" :totals="totals" />
        </aside>
      </div>
    </template>
  </div>
</template>
