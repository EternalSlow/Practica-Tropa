<script setup>
defineProps({
  kicker: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <header class="page-head">
    <div class="page-head__text">
      <p v-if="kicker" class="eyebrow">{{ kicker }}</p>
      <h1 class="page-title">{{ title }}</h1>
      <p v-if="description" class="page-description">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="page-head__actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.page-head__text {
  min-width: 0;
}

.page-head__text .page-title {
  margin-top: 8px;
}
</style>
