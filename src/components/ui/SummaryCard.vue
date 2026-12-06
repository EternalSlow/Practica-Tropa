<script setup>
defineProps({
  label: { type: String, default: 'Сводка' },
  title: { type: String, required: true },
})
</script>

<template>
  <aside class="summary">
    <p class="eyebrow">{{ label }}</p>
    <h2 class="summary__title">{{ title }}</h2>
    <slot />
    <div v-if="$slots.footer" class="summary__footer">
      <slot name="footer" />
    </div>
  </aside>
</template>
