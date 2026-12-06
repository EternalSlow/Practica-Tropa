<script setup>
defineProps({
  modelValue: { type: Number, default: 5 },
  label: { type: String, default: '' },
})

defineEmits(['update:modelValue'])

const ratings = [1, 2, 3, 4, 5]
</script>

<template>
  <div class="rating">
    <div class="rating__scale" role="group" aria-label="Оценка от 1 до 5">
      <button
        v-for="value in ratings"
        :key="value"
        type="button"
        class="rating__item"
        :class="{ 'rating__item--active': modelValue === value }"
        :aria-pressed="modelValue === value"
        @click="$emit('update:modelValue', value)"
      >
        {{ value }}
      </button>
    </div>
    <p class="rating__caption">{{ modelValue }} из 5 · {{ label }}</p>
  </div>
</template>

<style scoped>
.rating {
  display: grid;
  gap: 8px;
}

.rating__scale {
  display: grid;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.rating__item {
  height: 40px;
  border-left: 1px solid var(--line);
  color: var(--text-muted);
  font-size: 13px;
  transition: background 0.16s ease, color 0.16s ease;
}

.rating__item:first-child {
  border-left: 0;
}

.rating__item:hover {
  background: var(--surface-muted);
  color: var(--ink);
}

.rating__item--active {
  background: var(--lime);
  color: #2b3912;
  font-weight: 600;
}

.rating__caption {
  color: var(--text-muted);
  font-size: 11.5px;
}

@media (max-width: 720px) {
  .rating__item {
    height: 46px;
    font-size: 15px;
  }
}
</style>
