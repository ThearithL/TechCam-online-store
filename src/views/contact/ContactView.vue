<script setup>
import { reactive, ref, computed } from 'vue'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, ExternalLink } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import { messageService } from '@/services/messageService'
import { useSettingsStore } from '@/stores/settings'
import { isEmail, req } from '@/utils/validators'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n(), st = useSettingsStore(), f = reactive({ name: '', email: '', subject: '', message: '' }), e = reactive({}), done = ref(false)

// Default info (shown when the admin has not filled in store settings)
const defaults = {
  phone: '0 12 3333 4444',
  email: 'techcam@2026.com',
  address: 'Russian Federation Blvd (110), Toul Kork, Phnom Penh, Cambodia',
  hours: 'Mon - Sat: 8:00 AM - 5:00 PM',
  facebook: 'https://facebook.com/',
  instagram: 'https://instagram.com/',
}
const val = (k) => st.settings.store?.[k] || defaults[k]

// Map: Royal University of Phnom Penh (RUPP)
const mapQuery = 'Royal University of Phnom Penh, Cambodia'
const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`

function submit() {
  const x = {}
  if (!req(f.name)) x.name = t('err.required')
  if (!isEmail(f.email)) x.email = t('err.email')
  if (!req(f.subject)) x.subject = t('err.required')
  if (f.message.trim().length < 10) x.message = t('err.message')
  Object.keys(e).forEach((k) => delete e[k]); Object.assign(e, x)
  if (Object.keys(x).length) { done.value = false; return }
  const r = messageService.addContact({ ...f })
  if (!r.ok) { e.message = r.message; return }
  Object.assign(f, { name: '', email: '', subject: '', message: '' }); done.value = true
}

const info = computed(() => [
  [Phone, val('phone')],
  [Mail, val('email')],
  [MapPin, val('address')],
  [Clock, val('hours')],
].filter((x) => x[1]))

const social = computed(() => [
  [Facebook, val('facebook'), 'Facebook'],
  [Instagram, val('instagram'), 'Instagram'],
].filter((x) => x[1]))
</script>

<template>
  <div class="container-x py-8">
    <h1 class="text-3xl font-bold">{{ t('nav.contact') }}</h1>
    <p class="mb-6 mt-1 text-slate-500">{{ t('contact.sub') }}</p>

    <div class="grid gap-6 lg:grid-cols-5">
      <div class="space-y-3 lg:col-span-2">
        <div v-for="i in info" :key="i[1]" class="card flex items-center gap-3 p-4">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <component :is="i[0]" class="h-5 w-5" />
          </span>
          <span class="text-sm">{{ i[1] }}</span>
        </div>

        <div v-if="social.length" class="flex gap-2">
          <a v-for="s in social" :key="s[2]" :href="s[1]" target="_blank" rel="noopener noreferrer"
             class="icon-btn border border-slate-200 bg-white" :aria-label="s[2]">
            <component :is="s[0]" class="h-5 w-5" />
          </a>
        </div>
      </div>

      <form class="card space-y-4 p-4 sm:p-6 lg:col-span-3" novalidate @submit.prevent="submit">
        <p v-if="done" class="rounded-lg bg-green-50 px-3 py-3 text-sm font-medium text-green-700" role="status">{{ t('contact.ok') }}</p>
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField id="m-name" :label="t('fullName')" :error="e.name">
            <input id="m-name" v-model="f.name" class="input" :class="e.name && 'input-error'" />
          </FormField>
          <FormField id="m-email" :label="t('email')" :error="e.email">
            <input id="m-email" v-model="f.email" type="email" class="input" :class="e.email && 'input-error'" />
          </FormField>
        </div>
        <FormField id="m-sub" :label="t('subject')" :error="e.subject">
          <input id="m-sub" v-model="f.subject" class="input" :class="e.subject && 'input-error'" />
        </FormField>
        <FormField id="m-msg" :label="t('message')" :error="e.message">
          <textarea id="m-msg" v-model="f.message" rows="5" class="input py-2" :class="e.message && 'input-error'"></textarea>
        </FormField>
        <button class="btn-primary btn-lg" type="submit">{{ t('send') }}</button>
      </form>
    </div>

    <!-- Map: RUPP, Phnom Penh -->
    <section class="card mt-6 overflow-hidden">
      <div class="flex items-center justify-between gap-3 p-4">
        <h2 class="flex items-center gap-2 text-lg font-semibold">
          <MapPin class="h-5 w-5 text-blue-600" /> Royal University of Phnom Penh (RUPP)
        </h2>
        <a :href="mapLink" target="_blank" rel="noopener noreferrer"
           class="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
          Open in Google Maps <ExternalLink class="h-4 w-4" />
        </a>
      </div>
      <iframe
        :src="mapSrc"
        title="Map of Royal University of Phnom Penh"
        class="h-80 w-full border-0 sm:h-96"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  </div>
</template>