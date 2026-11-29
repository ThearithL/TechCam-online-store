<script setup>
import { computed } from 'vue'
const props = defineProps({ data: Array })
const W = 600, H = 220, P = { l: 40, r: 10, t: 10, b: 28 }
const max = computed(() => Math.max(1, ...props.data.map((d) => d.value)) * 1.1)
const pts = computed(() => props.data.map((d, i) => [P.l + (i * (W - P.l - P.r)) / Math.max(1, props.data.length - 1), P.t + (1 - d.value / max.value) * (H - P.t - P.b)]))
const line = computed(() => pts.value.map((p) => p.join(',')).join(' '))
const area = computed(() => `${P.l},${H - P.b} ${line.value} ${W - P.r},${H - P.b}`)
const step = computed(() => Math.ceil(props.data.length / 7))
const ticks = computed(() => [0, 0.5, 1].map((r) => ({ y: P.t + (1 - r) * (H - P.t - P.b), v: Math.round(max.value * r) })))
</script>
<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="h-auto w-full" role="img" aria-label="Sales chart">
    <g v-for="t in ticks" :key="t.y"><line :x1="P.l" :x2="W - P.r" :y1="t.y" :y2="t.y" stroke="#E2E8F0" /><text :x="P.l - 6" :y="t.y + 4" text-anchor="end" font-size="10" fill="#64748B">${{ t.v }}</text></g>
    <polygon :points="area" fill="#2563EB" opacity=".1" />
    <polyline :points="line" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linejoin="round" />
    <circle v-for="(p, i) in pts" :key="i" :cx="p[0]" :cy="p[1]" r="3" fill="#2563EB"><title>{{ data[i].label }}: ${{ data[i].value.toFixed(2) }}</title></circle>
    <text v-for="(d, i) in data" v-show="i % step === 0" :key="'l' + i" :x="pts[i][0]" :y="H - 8" text-anchor="middle" font-size="10" fill="#64748B">{{ d.label }}</text>
  </svg>
</template>
