<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  applications: { type: Array, default: () => [] },
  teamLink: { type: String, required: true },
})
</script>

<template>
  <section class="requests">
    <div class="requests__head">
      <h2 class="requests__title">Новые заявки</h2>
      <RouterLink :to="teamLink" class="requests__link">Все заявки</RouterLink>
    </div>
    <ul v-if="applications.length" class="requests__list">
      <li v-for="application in applications" :key="application.id" class="requests__item">
        <span class="badge badge--lime requests__badge">{{ application.name.split(' ')[0] }}</span>
        <span class="requests__text">{{ application.name }} · {{ application.summary }}</span>
      </li>
    </ul>
    <p v-else class="requests__empty">Новых заявок пока нет.</p>
  </section>
</template>

<style scoped>
.requests {
  min-width: 0;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.requests__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.requests__title {
  color: var(--ink);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.requests__link {
  color: var(--text-muted);
  font-size: 11.5px;
  text-decoration: underline;
  text-decoration-color: rgba(19, 59, 50, 0.25);
  text-underline-offset: 3px;
}

.requests__link:hover {
  color: var(--ink);
  text-decoration-color: var(--ink);
}

.requests__list {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.requests__item {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.requests__badge {
  flex: 0 0 auto;
  font-size: 9px;
}

.requests__text {
  overflow: hidden;
  color: var(--text);
  font-size: 12.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.requests__empty {
  margin-top: 15px;
  color: var(--text-muted);
  font-size: 12.5px;
}
</style>
