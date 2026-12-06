<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()
const route = useRoute()
const trip = store.primaryTrip

const sections = computed(() => {
  const base = `/trips/${trip.value.id}`
  return [
    { label: 'Маршрут', short: 'Маршрут', to: `${base}/route` },
    { label: 'Снаряжение', short: 'Снаряжение', to: `${base}/gear` },
    { label: 'Участники', short: 'Команда', to: `${base}/participants` },
    { label: 'План подготовки', short: 'План', to: `${base}/plan` },
    { label: 'Бюджет', short: 'Бюджет', to: `${base}/budget` },
    { label: 'Сообщения', short: 'Чат', to: `${base}/messages` },
    { label: 'Уведомления', short: 'Уведомления', to: '/notifications' },
    { label: 'Отзывы', short: 'Отзывы', to: `${base}/review` },
  ]
})
</script>

<template>
  <div class="context-bar">
    <div class="context-bar__inner">
      <span class="badge badge--mint context-bar__trip">{{ trip.shortTitle }}</span>
      <nav class="context-bar__nav" aria-label="Разделы похода">
        <RouterLink
          v-for="section in sections"
          :key="section.to"
          :to="section.to"
          class="context-link"
          :class="{ 'context-link--active': route.path === section.to }"
          :aria-current="route.path === section.to ? 'page' : undefined"
        >
          {{ section.short }}
        </RouterLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.context-bar {
  display: none;
  position: sticky;
  z-index: 40;
  top: var(--header-h);
  margin: -32px calc(var(--page-x) * -1) 24px;
  border-bottom: 1px solid var(--line);
  background: var(--cream);
}

.context-bar__inner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px var(--page-x);
}

.context-bar__trip {
  flex: 0 0 auto;
}

.context-bar__nav {
  display: flex;
  min-width: 0;
  gap: 7px;
  padding-bottom: 1px;
  overflow-x: auto;
  scrollbar-width: none;
}

.context-bar__nav::-webkit-scrollbar {
  display: none;
}

.context-link {
  display: inline-flex;
  min-height: 32px;
  flex: 0 0 auto;
  align-items: center;
  padding: 0 13px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
}

.context-link--active {
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}

@media (max-width: 1024px) {
  .context-bar {
    display: block;
  }
}

@media (max-width: 720px) {
  .context-bar {
    margin-top: -24px;
    margin-bottom: 18px;
  }

  .context-bar__inner {
    padding: 8px var(--page-x);
  }

  .context-bar__trip {
    display: none;
  }

  .context-link {
    min-height: 36px;
    padding: 0 12px;
  }
}
</style>
