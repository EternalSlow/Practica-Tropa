<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  forId: { type: String, default: '' },
})
</script>

<template>
  <div class="field" :class="{ 'field--error': error }">
    <label v-if="label" class="field__label" :for="forId || undefined">{{ label }}</label>
    <slot />
    <p v-if="error" class="field__error" role="alert">
      <AppIcon name="alert" :size="13" />
      <span>{{ error }}</span>
    </p>
    <p v-else-if="hint" class="field__hint">{{ hint }}</p>
  </div>
</template>
