<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  tone: { type: String, default: 'dark' },
  label: { type: String, default: 'Прогресс' },
})

const percent = computed(() => {
  if (!props.max) return 0
  return Math.min(100, Math.max(0, Math.round((props.value / props.max) * 100)))
})
</script>

<template>
  <div
    class="progress"
    :class="`progress--${tone}`"
    role="progressbar"
    :aria-valuenow="value"
    :aria-valuemin="0"
    :aria-valuemax="max"
    :aria-label="label"
  >
    <div class="progress__bar" :style="{ width: `${percent}%` }" />
  </div>
</template>

<style scoped>
.progress--lime {
  background: rgba(255, 255, 255, 0.18);
}

.progress--lime .progress__bar {
  background: var(--lime);
}
</style>
