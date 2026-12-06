<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <label class="check">
    <input
      class="check__input"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="check__box">
      <AppIcon name="check" :size="12" :stroke-width="2.6" />
    </span>
    <span class="check__text">
      {{ label }}
      <span v-if="hint" class="check__hint">{{ hint }}</span>
    </span>
  </label>
</template>
