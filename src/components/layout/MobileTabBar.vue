<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const route = useRoute()
const trip = store.primaryTrip

const tabs = computed(() => [
  { label: 'Главная', icon: 'mountain', to: '/', match: 'home' },
  { label: 'Поход', icon: 'route', to: `/trips/${trip.value.id}/route`, match: 'trip' },
  { label: 'Команда', icon: 'users', to: `/trips/${trip.value.id}/participants`, match: 'team' },
  { label: 'Профиль', icon: 'user', to: '/profile', match: 'profile' },
])

function isActive(tab) {
  if (tab.match === 'home') return route.path === '/'
  if (tab.match === 'profile') return route.path === '/profile'
  if (tab.match === 'team') return route.path.endsWith('/participants')
  return route.path.startsWith('/trips') && !route.path.endsWith('/participants')
}
</script>

<template>
  <nav class="tabbar" aria-label="Мобильная навигация">
    <RouterLink
      v-for="tab in tabs"
      :key="tab.to"
      :to="tab.to"
      class="tabbar__item"
      :class="{ 'tabbar__item--active': isActive(tab) }"
      :aria-current="isActive(tab) ? 'page' : undefined"
    >
      <span class="tabbar__pill">
        <AppIcon :name="tab.icon" :size="19" />
        <span class="tabbar__label">{{ tab.label }}</span>
      </span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.tabbar {
  display: none;
  position: fixed;
  z-index: 50;
  right: 0;
  bottom: 0;
  left: 0;
  height: calc(var(--tabbar-h) + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
}

.tabbar__item {
  display: flex;
  width: 25%;
  height: var(--tabbar-h);
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}

.tabbar__pill {
  display: flex;
  min-width: 68px;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 6px 12px;
  border-radius: 10px;
  transition: background 0.16s ease, color 0.16s ease;
}

.tabbar__label {
  font-size: 10px;
  line-height: 1.1;
}

.tabbar__item--active {
  color: var(--ink);
}

.tabbar__item--active .tabbar__pill {
  background: var(--mint);
}

@media (max-width: 900px) {
  .tabbar {
    display: flex;
  }
}
</style>
