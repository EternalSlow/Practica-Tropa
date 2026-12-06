<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()
const route = useRoute()
const trip = store.primaryTrip

const mainLinks = [
  { label: 'Мои походы', to: '/' },
  { label: 'Найти походы', to: '/trips' },
  { label: 'Профиль', to: '/profile' },
]

const sections = computed(() => {
  const base = `/trips/${trip.value.id}`
  return [
    { label: 'Маршрут', to: `${base}/route` },
    { label: 'Снаряжение', to: `${base}/gear` },
    { label: 'Участники', to: `${base}/participants` },
    { label: 'План подготовки', to: `${base}/plan` },
    { label: 'Бюджет', to: `${base}/budget` },
    { label: 'Сообщения', to: `${base}/messages` },
    { label: 'Уведомления', to: '/notifications' },
    { label: 'Отзывы', to: `${base}/review` },
  ]
})

function isActive(to) {
  if (to === '/') return route.path === '/' || route.name === 'trip-create' || route.name === 'trip-edit'
  if (to === '/trips') return route.path === '/trips' || route.name === 'trip-apply'
  return route.path === to
}
</script>

<template>
  <aside class="sidebar">
    <nav class="sidebar__nav" aria-label="Навигация личного кабинета">
      <p class="eyebrow sidebar__label">Навигация</p>
      <RouterLink
        v-for="link in mainLinks"
        :key="link.to"
        :to="link.to"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': isActive(link.to) }"
        :aria-current="isActive(link.to) ? 'page' : undefined"
      >
        {{ link.label }}
      </RouterLink>

      <span class="sidebar__divider" aria-hidden="true" />

      <RouterLink
        v-for="section in sections"
        :key="section.to"
        :to="section.to"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': route.path === section.to }"
        :aria-current="route.path === section.to ? 'page' : undefined"
      >
        {{ section.label }}
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  position: sticky;
  top: var(--header-h);
  height: calc(100vh - var(--header-h));
  overflow-y: auto;
  border-right: 1px solid var(--line);
  background: var(--surface);
}

.sidebar__nav {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  padding: 22px 12px 28px;
}

.sidebar__label {
  padding: 0 12px 12px;
  color: var(--text-faint);
}

.sidebar__link {
  position: relative;
  display: flex;
  min-height: 39px;
  align-items: center;
  padding: 0 12px 0 18px;
  border-radius: 8px;
  color: #4d5b54;
  font-size: 13px;
  line-height: 1.3;
  transition: background 0.16s ease, color 0.16s ease;
}

.sidebar__link:hover {
  background: var(--surface-muted);
  color: var(--ink);
}

.sidebar__link--active {
  background: var(--mint);
  color: var(--ink);
  font-weight: 500;
}

.sidebar__link--active::before {
  position: absolute;
  top: 50%;
  left: 8px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--ink);
  content: '';
  transform: translateY(-50%);
}

.sidebar__divider {
  height: 1px;
  margin: 14px 12px;
  background: var(--line);
}

@media (max-width: 1024px) {
  .sidebar {
    display: none;
  }
}
</style>
