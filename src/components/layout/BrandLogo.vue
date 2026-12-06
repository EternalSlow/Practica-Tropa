<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/" class="brand" aria-label="Тропа — на главную">
    <svg
      class="brand__mark"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M2.8 19 9.3 5.8l3.6 7.4 2.3-4L21.2 19H2.8Z" />
      <path d="M8 12.2h3" />
    </svg>
    <span class="brand__name">ТРОПА</span>
  </RouterLink>
</template>

<style scoped>
.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--lime);
}

.brand__mark {
  flex: 0 0 auto;
}

.brand__name {
  color: var(--lime);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1;
  white-space: nowrap;
}
</style>
