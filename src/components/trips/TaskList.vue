<script setup>
import { computed } from 'vue'
import { formatShortDate } from '@/utils/format'
import BaseCheckbox from '@/components/ui/BaseCheckbox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const props = defineProps({
  tasks: { type: Array, default: () => [] },
})

const emit = defineEmits(['toggle', 'remove'])

const statusTone = computed(() => (status) => {
  if (status === 'Готово') return 'badge--mint'
  if (status === 'В работе') return 'badge--lime'
  return 'badge--outline'
})
</script>

<template>
  <div class="tasks">
    <div v-if="!tasks.length" class="empty">
      <span class="empty__icon">
        <AppIcon name="checklist" :size="22" />
      </span>
      <p class="empty__title">Задач нет</p>
      <p class="empty__text">Добавьте первый шаг подготовки — остальное можно планировать постепенно.</p>
    </div>

    <ul v-else class="tasks__list">
      <li v-for="task in tasks" :key="task.id" class="tasks__row" :class="{ 'tasks__row--done': task.done }">
        <BaseCheckbox
          :model-value="task.done"
          :label="task.title"
          @update:model-value="emit('toggle', task.id)"
        />
        <span class="tasks__due">{{ formatShortDate(task.due) }}</span>
        <span class="tasks__owner">{{ task.owner }}</span>
        <span class="badge" :class="statusTone(task.status)">{{ task.status }}</span>
        <button
          type="button"
          class="tasks__remove"
          :aria-label="`Удалить задачу ${task.title}`"
          @click="emit('remove', task.id)"
        >
          <AppIcon name="trash" :size="15" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.tasks__list {
  display: grid;
}

.tasks__row {
  display: grid;
  align-items: center;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  grid-template-columns: minmax(0, 1fr) auto 140px auto 30px;
  gap: 12px;
}

.tasks__row:last-child {
  border-bottom: 0;
}

.tasks__row--done :deep(.check__text) {
  color: var(--text-muted);
  text-decoration: line-through;
  text-decoration-color: rgba(19, 59, 50, 0.3);
}

.tasks__due {
  color: var(--text-muted);
  font-size: 11.5px;
  white-space: nowrap;
}

.tasks__owner {
  overflow: hidden;
  color: var(--text-muted);
  font-size: 11.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tasks__remove {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 6px;
  color: var(--text-faint);
  opacity: 0;
  transition: opacity 0.16s ease, background 0.16s ease, color 0.16s ease;
}

.tasks__row:hover .tasks__remove,
.tasks__remove:focus-visible {
  opacity: 1;
}

.tasks__remove:hover {
  background: var(--danger-soft);
  color: var(--danger);
}

@media (max-width: 900px) {
  .tasks__row {
    grid-template-columns: minmax(0, 1fr) auto auto 30px;
  }

  .tasks__owner {
    display: none;
  }
}

@media (max-width: 620px) {
  .tasks__row {
    grid-template-columns: minmax(0, 1fr) auto 30px;
    gap: 8px;
  }

  .tasks__due {
    display: none;
  }

  .tasks__remove {
    opacity: 1;
  }
}
</style>
