<script setup>
import { formatMoney } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  expenses: { type: Array, default: () => [] },
})

const emit = defineEmits(['remove'])
</script>

<template>
  <div class="expenses">
    <div v-if="!expenses.length" class="empty">
      <span class="empty__icon">
        <AppIcon name="wallet" :size="22" />
      </span>
      <p class="empty__title">Расходов пока нет</p>
      <p class="empty__text">Добавьте трансфер, продукты и снаряжение — смета пересчитается автоматически.</p>
    </div>

    <ul v-else class="expenses__list">
      <li v-for="expense in expenses" :key="expense.id" class="expense">
        <span class="badge badge--mint expense__category">{{ expense.category }}</span>
        <span class="expense__body">
          <span class="expense__title">{{ expense.title }}</span>
          <span class="expense__split">{{ expense.split }}</span>
        </span>
        <span class="expense__amount">{{ formatMoney(expense.amount) }}</span>
        <button
          type="button"
          class="expense__remove"
          :aria-label="`Удалить расход ${expense.title}`"
          @click="emit('remove', expense)"
        >
          <AppIcon name="trash" :size="15" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.expenses__list {
  display: grid;
}

.expense {
  display: grid;
  align-items: center;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  grid-template-columns: auto minmax(0, 1fr) auto 30px;
  gap: 12px;
}

.expense:last-child {
  border-bottom: 0;
}

.expense__category {
  align-self: start;
  margin-top: 1px;
}

.expense__body {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.expense__title {
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
}

.expense__split {
  color: var(--text-muted);
  font-size: 11px;
}

.expense__amount {
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
}

.expense__remove {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 6px;
  color: var(--text-faint);
  opacity: 0;
  transition: opacity 0.16s ease, background 0.16s ease, color 0.16s ease;
}

.expense:hover .expense__remove,
.expense__remove:focus-visible {
  opacity: 1;
}

.expense__remove:hover {
  background: var(--danger-soft);
  color: var(--danger);
}

@media (max-width: 720px) {
  .expense {
    grid-template-columns: minmax(0, 1fr) auto 30px;
    gap: 8px;
  }

  .expense__category {
    display: none;
  }

  .expense__remove {
    opacity: 1;
  }
}
</style>
