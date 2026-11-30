<script setup>
import { reactive, ref, computed } from 'vue'
import FormField from '@/components/common/FormField.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import { useSettingsStore } from '@/stores/settings'
import { useAdminStore } from '@/stores/admin'
import { useToast } from '@/composables/useToast'
import { usage } from '@/utils/storage'
const st = useSettingsStore(), admin = useAdminStore(), toast = useToast(), confirm = ref(false)
const s = st.settings
const f = reactive({ rate: s.exchangeRate, free: s.freeShippingThreshold, std: s.deliveryFees.standard, exp: s.deliveryFees.express }), err = ref('')
const info = reactive({ ...s.store }), announce = ref(s.announcements.join('\n'))
const used = ref(usage())
const pct = computed(() => Math.min(100, Math.round((used.value.bytes / used.value.quota) * 100)))
const mb = (b) => (b / 1024 / 1024).toFixed(2)
function save() {
  if (![f.rate, f.free, f.std, f.exp].every((v) => String(v).trim() !== '' && Number(v) >= 0) || !(Number(f.rate) > 0)) { err.value = 'Enter valid positive numbers (exchange rate must be above 0).'; return }
  err.value = ''
  const r = st.save({ exchangeRate: Number(f.rate), freeShippingThreshold: Number(f.free), deliveryFees: { standard: Number(f.std), express: Number(f.exp) } })
  toast.push(r.ok ? 'Settings saved' : r.message, r.ok ? 'success' : 'error')
}
function saveStore() {
  const r = st.save({ store: { ...info }, announcements: announce.value.split('\n').map((x) => x.trim()).filter(Boolean) })
  toast.push(r.ok ? 'Store details saved' : r.message, r.ok ? 'success' : 'error')
}
</script>
<template>
  <div class="max-w-2xl space-y-6">
    <form class="card space-y-4 p-5" novalidate @submit.prevent="save">
      <h2 class="font-bold">Pricing & delivery</h2>
      <p v-if="err" class="text-sm font-medium text-red-600" role="alert">{{ err }}</p>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField id="st-rate" label="Exchange rate (1 USD in KHR)"><input id="st-rate" v-model="f.rate" type="number" min="1" class="input" /></FormField>
        <FormField id="st-free" label="Free standard delivery over (USD)" hint="Set 0 to disable the free-delivery message."><input id="st-free" v-model="f.free" type="number" min="0" class="input" /></FormField>
        <FormField id="st-std" label="Standard delivery fee (USD)"><input id="st-std" v-model="f.std" type="number" min="0" step="0.5" class="input" /></FormField>
        <FormField id="st-exp" label="Express delivery fee (USD)"><input id="st-exp" v-model="f.exp" type="number" min="0" step="0.5" class="input" /></FormField>
      </div>
      <button class="btn-primary" type="submit">Save settings</button>
    </form>

    <form class="card space-y-4 p-5" novalidate @submit.prevent="saveStore">
      <h2 class="font-bold">Store details</h2>
      <p class="text-sm text-slate-500">Shown in the footer and on the Contact page. Empty fields are hidden.</p>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField id="si-phone" label="Phone"><input id="si-phone" v-model="info.phone" class="input" /></FormField>
        <FormField id="si-email" label="Email"><input id="si-email" v-model="info.email" type="email" class="input" /></FormField>
        <FormField id="si-addr" label="Address" class="sm:col-span-2"><input id="si-addr" v-model="info.address" class="input" /></FormField>
        <FormField id="si-hours" label="Opening hours" class="sm:col-span-2"><input id="si-hours" v-model="info.hours" class="input" /></FormField>
        <FormField id="si-fb" label="Facebook URL"><input id="si-fb" v-model="info.facebook" type="url" class="input" placeholder="https://" /></FormField>
        <FormField id="si-ig" label="Instagram URL"><input id="si-ig" v-model="info.instagram" type="url" class="input" placeholder="https://" /></FormField>
        <FormField id="si-yt" label="YouTube URL"><input id="si-yt" v-model="info.youtube" type="url" class="input" placeholder="https://" /></FormField>
        <FormField id="si-tg" label="Telegram URL"><input id="si-tg" v-model="info.telegram" type="url" class="input" placeholder="https://" /></FormField>
        <FormField id="si-ann" label="Announcement bar messages" hint="One per line (max 5). Leave empty to hide the bar." class="sm:col-span-2"><textarea id="si-ann" v-model="announce" rows="3" class="input py-2"></textarea></FormField>
      </div>
      <button class="btn-primary" type="submit">Save store details</button>
    </form>

    <div class="card space-y-3 p-5">
      <h2 class="font-bold">Browser storage</h2>
      <p class="text-sm text-slate-500">All data (products, images, orders…) lives in this browser's localStorage, which holds roughly 5 MB. Images are the biggest part. If you need many high-resolution images, IndexedDB is the recommended upgrade.</p>
      <div class="h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100"><div :class="['h-2 rounded-full', pct > 85 ? 'bg-red-500' : pct > 60 ? 'bg-amber-500' : 'bg-blue-600']" :style="{ width: pct + '%' }"></div></div>
      <p class="text-xs text-slate-500">~{{ mb(used.bytes) }} MB of ~{{ mb(used.quota) }} MB used ({{ pct }}%) <button class="ml-2 font-semibold text-blue-600 hover:underline" @click="used = usage()">Refresh</button></p>
    </div>

    <div class="card space-y-3 p-5"><h2 class="font-bold">Clear all data</h2><p class="text-sm text-slate-500">Deletes every product, category, brand, banner, order and customer saved in this browser. The store goes back to empty. The built-in admin account is not affected.</p><button class="btn-danger" @click="confirm = true">Clear all data</button></div>
    <ConfirmDialog v-model="confirm" title="Clear all data" message="Everything saved in this browser will be permanently deleted. Continue?" confirm-text="Delete everything" @confirm="admin.clearEverything()" />
  </div>
</template>
