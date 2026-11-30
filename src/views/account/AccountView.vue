<script setup>
import { reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { UserRound, ShoppingBag, Heart, Settings, LogOut } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { useSettingsStore } from '@/stores/settings'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { isEmail, isPhone, req } from '@/utils/validators'
const auth = useAuthStore(), st = useSettingsStore(), route = useRoute(), router = useRouter(), toast = useToast(), { t } = useI18n()
const tab = computed(() => route.meta.tab)
const u = computed(() => auth.user || {}) // reactive: the sidebar updates after saving and never reads a missing user
const f = reactive({ name: u.value.name || '', email: u.value.email || '', phone: u.value.phone || '', province: u.value.address?.province || '', district: u.value.address?.district || '', line: u.value.address?.line || '' })
const e = reactive({}), pw = reactive({ old: '', next: '', confirm: '' }), pe = reactive({})
const nav = [['/account', 'myProfile', UserRound], ['/orders', 'myOrders', ShoppingBag], ['/wishlist', 'wishlist', Heart], ['/account/settings', 'settings', Settings]]
function save() {
  const x = {}
  if (!req(f.name)) x.name = t('err.required'); if (!isEmail(f.email)) x.email = t('err.email'); if (!isPhone(f.phone)) x.phone = t('err.phone')
  Object.keys(e).forEach((k) => delete e[k]); Object.assign(e, x)
  if (Object.keys(x).length) return
  const r = auth.updateProfile({ name: f.name, email: f.email, phone: f.phone, address: { province: f.province, district: f.district, line: f.line } })
  if (!r.ok) { e.email = t(r.error); return }
  toast.push(t('toast.saved'))
}
function changePw() {
  const x = {}
  if (pw.next.length < 6) x.next = t('err.password'); if (pw.confirm !== pw.next) x.confirm = t('err.confirm')
  Object.keys(pe).forEach((k) => delete pe[k]); Object.assign(pe, x)
  if (Object.keys(x).length) return
  const r = auth.changePassword(pw.old, pw.next)
  if (!r.ok) { pe.old = t(r.error); return }
  pw.old = pw.next = pw.confirm = ''; toast.push(t('toast.saved'))
}
// Leave the page first, then end the session, so the guards do not send the user to the login page.
const logout = async () => { await router.push('/'); auth.logout() }
const initials = computed(() => String(u.value.name || '').split(' ').filter(Boolean).map((s) => s[0]).slice(0, 2).join('').toUpperCase())
</script>
<template>
  <div class="container-x py-6">
    <div class="grid gap-6 lg:grid-cols-4">
      <aside class="card h-fit p-3 lg:p-4">
        <div class="hidden flex-col items-center gap-1 pb-4 text-center lg:flex"><span class="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">{{ initials }}</span><p class="font-bold">{{ u.name }}</p><p class="text-xs text-slate-500">{{ u.email }}</p></div>
        <nav class="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col" aria-label="Account">
          <RouterLink v-for="n in nav" :key="n[0]" :to="n[0]" class="flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100" exact-active-class="!bg-blue-50 !text-blue-600"><component :is="n[2]" class="h-4 w-4" />{{ t(n[1]) }}</RouterLink>
          <button class="flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium text-red-600 hover:bg-red-50" @click="logout"><LogOut class="h-4 w-4" />{{ t('logout') }}</button>
        </nav>
      </aside>
      <section class="space-y-6 lg:col-span-3">
        <form v-if="tab === 'profile'" class="card space-y-4 p-4 sm:p-6" novalidate @submit.prevent="save">
          <h1 class="text-xl font-bold">{{ t('myProfile') }}</h1>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField id="a-name" :label="t('fullName')" :error="e.name"><input id="a-name" v-model="f.name" class="input" :class="e.name && 'input-error'" /></FormField>
            <FormField id="a-email" :label="t('email')" :error="e.email"><input id="a-email" v-model="f.email" type="email" class="input" :class="e.email && 'input-error'" /></FormField>
            <FormField id="a-phone" :label="t('phone')" :error="e.phone"><input id="a-phone" v-model="f.phone" type="tel" class="input" :class="e.phone && 'input-error'" /></FormField>
            <FormField id="a-prov" :label="t('province')"><input id="a-prov" v-model="f.province" class="input" /></FormField>
            <FormField id="a-dist" :label="t('district')"><input id="a-dist" v-model="f.district" class="input" /></FormField>
            <FormField id="a-line" :label="t('address')"><input id="a-line" v-model="f.line" class="input" /></FormField>
          </div>
          <button class="btn-primary" type="submit">{{ t('save') }}</button>
        </form>
        <template v-else>
          <div class="card space-y-4 p-4 sm:p-6">
            <h1 class="text-xl font-bold">{{ t('settings') }}</h1>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField id="s-lang" :label="t('language')"><select id="s-lang" class="input" :value="st.language" @change="st.setLanguage($event.target.value)"><option value="en">English</option><option value="km">ខ្មែរ</option></select></FormField>
              <FormField id="s-cur" :label="t('currency')"><select id="s-cur" class="input" :value="st.currency" @change="st.setCurrency($event.target.value)"><option value="USD">USD ($)</option><option value="KHR">KHR (៛)</option></select></FormField>
            </div>
          </div>
          <form class="card space-y-4 p-4 sm:p-6" novalidate @submit.prevent="changePw">
            <h2 class="text-lg font-bold">{{ t('changePassword') }}</h2>
            <div class="grid gap-4 sm:grid-cols-3">
              <FormField id="p-old" :label="t('currentPassword')" :error="pe.old"><input id="p-old" v-model="pw.old" type="password" class="input" :class="pe.old && 'input-error'" /></FormField>
              <FormField id="p-new" :label="t('newPassword')" :error="pe.next"><input id="p-new" v-model="pw.next" type="password" class="input" :class="pe.next && 'input-error'" /></FormField>
              <FormField id="p-cf" :label="t('confirmPassword')" :error="pe.confirm"><input id="p-cf" v-model="pw.confirm" type="password" class="input" :class="pe.confirm && 'input-error'" /></FormField>
            </div>
            <button class="btn-primary" type="submit">{{ t('save') }}</button>
          </form>
        </template>
      </section>
    </div>
  </div>
</template>
