<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  caption: { type: String, required: true },
  to: { type: String, required: true },
})
</script>

<template>
  <RouterLink :to="to" class="stat">
    <span class="eyebrow stat__label">{{ label }}</span>
    <span class="stat__value">{{ value }}</span>
    <span class="stat__caption">{{ caption }}</span>
  </RouterLink>
</template>

<style scoped>
.stat {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 20px 22px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.stat:hover {
  border-color: var(--mint-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.stat__label {
  color: var(--text-muted);
  font-size: 9.5px;
}

.stat__value {
  margin-top: 11px;
  color: var(--ink);
  font-size: clamp(24px, 2.2vw, 30px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
}

.stat__caption {
  margin-top: 7px;
  color: var(--text-muted);
  font-size: 11.5px;
}
</style>
