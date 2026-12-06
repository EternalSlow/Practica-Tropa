<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
  strokeWidth: { type: [Number, String], default: 1.7 },
})

const icons = {
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/>',
  users:
    '<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c1-3.4 3.2-5 6.2-5s5.2 1.6 6.2 5"/><path d="M16 5.3a3 3 0 0 1 0 5.7"/><path d="M17.4 15.4c2.1.6 3.4 2.1 3.8 4.6"/>',
  mountain: '<path d="M2.5 19 9.5 5.5 14 14l2.5-4.2L21.5 19h-19Z"/>',
  route:
    '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h4a4 4 0 0 0 0-8h-2a4 4 0 0 1 0-8h6"/>',
  backpack:
    '<path d="M9 7V5.5a3 3 0 0 1 6 0V7"/><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M8 12h8"/><path d="M9 20v-4h6v4"/>',
  checklist:
    '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="m8 8 1.4 1.4L12 6.8"/><path d="m8 14 1.4 1.4L12 12.8"/><path d="M14.5 8H17"/><path d="M14.5 14H17"/>',
  wallet:
    '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.1" fill="currentColor" stroke="none"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
  check: '<path d="m5 12.5 5 5L19 7"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  trash:
    '<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  eye:
    '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.7"/>',
  eyeOff:
    '<path d="M3 3l18 18"/><path d="M10.6 6.4A11 11 0 0 1 12 6.3c6.5 0 10 5.7 10 5.7a17 17 0 0 1-3.1 3.7"/><path d="M6.3 7.4A17.6 17.6 0 0 0 2 12s3.5 5.7 10 5.7a11 11 0 0 0 4-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  star:
    '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 1.8"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/>',
  logoutArrow: '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4"/><path d="M9 12h10"/>',
  send: '<path d="M21 3 10.5 13.5"/><path d="M21 3 14.5 21l-4-7.5L3 9.5 21 3Z"/>',
}

const markup = computed(() => icons[props.name] || '')
const pixelSize = computed(() => `${props.size}px`)
</script>

<template>
  <svg
    class="app-icon"
    :width="pixelSize"
    :height="pixelSize"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    v-html="markup"
  />
</template>

<style scoped>
.app-icon {
  flex: 0 0 auto;
}
</style>
