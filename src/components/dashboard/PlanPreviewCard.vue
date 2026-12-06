<script setup>
import { RouterLink } from 'vue-router'
import { formatShortDate } from '@/utils/format'

defineProps({
  tasks: { type: Array, default: () => [] },
  planLink: { type: String, required: true },
})
</script>

<template>
  <section class="preview">
    <div class="preview__head">
      <h2 class="preview__title">Следующее в плане</h2>
      <RouterLink :to="planLink" class="preview__link">Весь план</RouterLink>
    </div>
    <ul v-if="tasks.length" class="preview__list">
      <li v-for="task in tasks" :key="task.id" class="preview__item">
        <span class="preview__date">{{ formatShortDate(task.due) }}</span>
        <span class="preview__text">{{ task.title }}</span>
      </li>
    </ul>
    <p v-else class="preview__empty">Все задачи на сегодня закрыты.</p>
  </section>
</template>

<style scoped>
.preview {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.preview__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.preview__title {
  color: var(--ink);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.preview__link {
  color: var(--text-muted);
  font-size: 11.5px;
  text-decoration: underline;
  text-decoration-color: rgba(19, 59, 50, 0.25);
  text-underline-offset: 3px;
}

.preview__link:hover {
  color: var(--ink);
  text-decoration-color: var(--ink);
}

.preview__list {
  display: grid;
  gap: 9px;
  margin-top: 18px;
}

.preview__item {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.preview__date {
  padding: 4px 7px;
  border-radius: 5px;
  background: var(--mint);
  color: var(--ink);
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

.preview__text {
  overflow: hidden;
  color: var(--text);
  font-size: 12.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview__empty {
  margin-top: 15px;
  color: var(--text-muted);
  font-size: 12.5px;
}
</style>
