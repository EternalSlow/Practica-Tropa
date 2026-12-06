<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { getInitials } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandLogo from './BrandLogo.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const state = store.state
const unreadCount = store.unreadCount
const trip = store.primaryTrip

const notificationsOpen = ref(false)
const userMenuOpen = ref(false)
const drawerOpen = ref(false)
const drawerCloseRef = ref(null)

const firstName = computed(() => state.user.name.split(' ')[0] || 'Анна')
const initials = computed(() => getInitials(state.user.name))

const mainLinks = [
  { label: 'Мои походы', to: '/' },
  { label: 'Найти походы', to: '/trips' },
  { label: 'Календарь', to: '/calendar' },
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

const recentNotifications = computed(() => state.notifications.slice(0, 3))

function isNavActive(to) {
  if (to === '/') {
    return route.path === '/' || (route.path.startsWith('/trips/') && route.name !== 'trip-apply')
  }
  if (to === '/trips') return route.path === '/trips' || route.name === 'trip-apply'
  return route.path === to
}

function closeMenus() {
  notificationsOpen.value = false
  userMenuOpen.value = false
}

function toggleNotifications() {
  userMenuOpen.value = false
  notificationsOpen.value = !notificationsOpen.value
}

function toggleUserMenu() {
  notificationsOpen.value = false
  userMenuOpen.value = !userMenuOpen.value
}

function openNotification(notification) {
  store.markNotificationRead(notification.id)
  closeMenus()
  router.push('/notifications')
}

function openDrawer() {
  drawerOpen.value = true
}

function closeDrawer() {
  drawerOpen.value = false
}

async function handleLogout() {
  closeMenus()
  drawerOpen.value = false
  store.signOut()
  await router.push('/login')
  store.notify('Вы вышли из аккаунта')
}

function handleKeydown(event) {
  if (event.key !== 'Escape') return
  closeMenus()
  drawerOpen.value = false
}

function handleDocumentClick() {
  closeMenus()
}

watch(
  () => route.fullPath,
  () => {
    closeMenus()
    drawerOpen.value = false
  },
)

watch(drawerOpen, async (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
  if (!isOpen) return
  await nextTick()
  drawerCloseRef.value?.focus()
})

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <div class="site-header__start">
        <button
          class="header-burger"
          type="button"
          aria-label="Открыть меню"
          :aria-expanded="drawerOpen"
          @click.stop="openDrawer"
        >
          <AppIcon name="menu" :size="20" />
        </button>
        <BrandLogo />
      </div>

      <nav class="site-nav" aria-label="Основная навигация">
        <RouterLink
          v-for="link in mainLinks"
          :key="link.to"
          :to="link.to"
          class="site-nav__link"
          :class="{ 'site-nav__link--active': isNavActive(link.to) }"
          :aria-current="isNavActive(link.to) ? 'page' : undefined"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="site-header__actions">
        <div class="header-popover-wrap" @click.stop>
          <button
            class="header-action"
            type="button"
            aria-label="Уведомления"
            :aria-expanded="notificationsOpen"
            @click="toggleNotifications"
          >
            <AppIcon name="bell" :size="16" />
            <span class="header-action__label">Уведомления</span>
            <span v-if="unreadCount" class="header-action__divider" aria-hidden="true">·</span>
            <span v-if="unreadCount" class="header-action__count">{{ unreadCount }}</span>
          </button>

          <Transition name="popover">
            <div v-if="notificationsOpen" class="popover" role="dialog" aria-label="Последние уведомления">
              <div class="popover__head">
                <span class="eyebrow">Уведомления</span>
                <span v-if="unreadCount" class="badge badge--mint">{{ unreadCount }} новых</span>
              </div>
              <ul class="notify-list">
                <li v-for="notification in recentNotifications" :key="notification.id">
                  <button type="button" class="notify-item" @click="openNotification(notification)">
                    <span class="notify-item__dot" :class="{ 'notify-item__dot--unread': notification.unread }" />
                    <span class="notify-item__body">
                      <span class="notify-item__text">{{ notification.text }}</span>
                      <span class="notify-item__date">{{ notification.date }}</span>
                    </span>
                  </button>
                </li>
              </ul>
              <div class="popover__foot">
                <RouterLink to="/notifications" class="btn btn--soft btn--sm btn--block">
                  Все уведомления
                </RouterLink>
              </div>
            </div>
          </Transition>
        </div>

        <div class="header-user-wrap" @click.stop>
          <button
            class="header-user"
            type="button"
            :aria-expanded="userMenuOpen"
            aria-label="Меню профиля"
            @click="toggleUserMenu"
          >
            <span class="avatar header-user__avatar">{{ initials }}</span>
            <span class="header-user__name">{{ firstName }}</span>
            <AppIcon class="header-user__chevron" name="chevronDown" :size="12" />
          </button>

          <Transition name="popover">
            <div v-if="userMenuOpen" class="popover popover--user" role="dialog" aria-label="Профиль">
              <div class="user-card">
                <span class="avatar avatar--lg header-user__avatar">{{ initials }}</span>
                <span class="user-card__text">
                  <strong>{{ state.user.name }}</strong>
                  <span>{{ state.user.email }}</span>
                </span>
              </div>
              <div class="popover__list">
                <RouterLink to="/profile" class="popover__link">
                  <AppIcon name="user" :size="16" />
                  Мой профиль
                </RouterLink>
                <RouterLink to="/" class="popover__link">
                  <AppIcon name="mountain" :size="16" />
                  Мои походы
                </RouterLink>
                <RouterLink to="/calendar" class="popover__link">
                  <AppIcon name="calendar" :size="16" />
                  Календарь
                </RouterLink>
              </div>
              <button type="button" class="popover__logout" @click="handleLogout">
                <AppIcon name="logoutArrow" :size="16" />
                Выйти
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="drawerOpen" class="drawer" @mousedown.self="closeDrawer">
        <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню приложения">
          <div class="drawer__head">
            <BrandLogo />
            <button
              ref="drawerCloseRef"
              class="drawer__close"
              type="button"
              aria-label="Закрыть меню"
              @click="closeDrawer"
            >
              <AppIcon name="close" :size="18" />
            </button>
          </div>

          <nav class="drawer__nav" aria-label="Навигация">
            <p class="eyebrow drawer__label">Навигация</p>
            <RouterLink
              v-for="link in mainLinks"
              :key="link.to"
              :to="link.to"
              class="drawer__link"
              :class="{ 'drawer__link--active': isNavActive(link.to) }"
              :aria-current="isNavActive(link.to) ? 'page' : undefined"
            >
              {{ link.label }}
            </RouterLink>

            <p class="eyebrow drawer__label drawer__label--spaced">Поход · {{ trip.shortTitle }}</p>
            <RouterLink
              v-for="section in sections"
              :key="section.to"
              :to="section.to"
              class="drawer__link"
              :class="{ 'drawer__link--active': route.path === section.to }"
              :aria-current="route.path === section.to ? 'page' : undefined"
            >
              {{ section.label }}
            </RouterLink>
          </nav>

          <div class="drawer__user">
            <div class="drawer__user-info">
              <span class="avatar">{{ initials }}</span>
              <span class="drawer__user-text">
                <strong>{{ state.user.name }}</strong>
                <span>{{ state.user.email }}</span>
              </span>
            </div>
            <button type="button" class="btn btn--outline btn--sm btn--block" @click="handleLogout">
              Выйти из аккаунта
            </button>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.site-header {
  position: sticky;
  z-index: 60;
  top: 0;
  background: var(--ink);
  color: #fff;
}

.site-header__inner {
  display: grid;
  width: 100%;
  max-width: 1600px;
  height: var(--header-h);
  align-items: center;
  padding: 0 clamp(18px, 3vw, 40px);
  margin: 0 auto;
  grid-template-columns: 1fr auto 1fr;
}

.site-header__start {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
}

.header-burger {
  display: none;
  width: 38px;
  height: 38px;
  place-items: center;
  border-radius: 8px;
  margin-left: -8px;
  color: rgba(255, 255, 255, 0.9);
}

.header-burger:hover {
  background: rgba(255, 255, 255, 0.09);
}

.site-nav {
  display: flex;
  justify-self: center;
  gap: 38px;
}

.site-nav__link {
  position: relative;
  padding: 7px 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12.5px;
  transition: color 0.16s ease;
}

.site-nav__link:hover {
  color: #fff;
}

.site-nav__link--active {
  color: #fff;
}

.site-nav__link--active::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: var(--lime);
  content: '';
}

.site-header__actions {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 16px;
}

.header-popover-wrap,
.header-user-wrap {
  position: relative;
}

.header-action {
  display: flex;
  min-height: 38px;
  align-items: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 12px;
  transition: color 0.16s ease;
}

.header-action:hover {
  color: #fff;
}

.header-action__divider {
  color: rgba(255, 255, 255, 0.45);
}

.header-action__count {
  color: var(--lime);
  font-weight: 600;
}

.header-user {
  display: flex;
  min-height: 38px;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-size: 12.5px;
}

.header-user__avatar {
  width: 27px;
  height: 27px;
  font-size: 9px;
}

.header-user__chevron {
  color: rgba(255, 255, 255, 0.55);
}

.popover {
  position: absolute;
  z-index: 70;
  top: calc(100% + 12px);
  right: 0;
  width: 340px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 28px 70px -28px rgba(6, 25, 20, 0.55);
}

.popover__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.notify-list {
  display: grid;
}

.notify-item {
  display: flex;
  width: 100%;
  gap: 10px;
  padding: 11px 0;
  border-top: 1px solid var(--line);
  text-align: left;
}

.notify-item:hover .notify-item__text {
  color: var(--ink);
}

.notify-item__dot {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--line-strong);
}

.notify-item__dot--unread {
  background: var(--ink);
}

.notify-item__body {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.notify-item__text {
  color: var(--text);
  font-size: 12.5px;
  line-height: 1.45;
  transition: color 0.16s ease;
}

.notify-item__date {
  color: var(--text-muted);
  font-size: 11px;
}

.popover__foot {
  padding-top: 10px;
  border-top: 1px solid var(--line);
}

.popover--user {
  width: 260px;
  padding: 12px;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 6px 4px 14px;
}

.user-card__text {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.user-card__text strong {
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
}

.user-card__text span {
  overflow: hidden;
  color: var(--text-muted);
  font-size: 11.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.popover__list {
  display: grid;
  gap: 2px;
  padding: 6px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.popover__link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 8px;
  border-radius: 7px;
  color: var(--text);
  font-size: 12.5px;
}

.popover__link:hover {
  background: var(--mint);
  color: var(--ink);
}

.popover__logout {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 4px;
  color: var(--danger);
  font-size: 12.5px;
}

.popover__logout:hover {
  color: var(--danger-deep);
}

.popover-enter-active,
.popover-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.popover-enter-from,
.popover-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.drawer {
  position: fixed;
  z-index: 110;
  inset: 0;
  display: flex;
  background: rgba(10, 36, 29, 0.5);
  backdrop-filter: blur(2px);
}

.drawer__panel {
  display: flex;
  width: min(310px, 86vw);
  max-height: 100vh;
  flex-direction: column;
  background: var(--surface);
  box-shadow: 24px 0 60px -30px rgba(6, 25, 20, 0.6);
}

.drawer__head {
  display: flex;
  height: var(--header-h);
  flex: 0 0 auto;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px 0 22px;
  background: var(--ink);
}

.drawer__close {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 50%;
  color: rgba(255, 255, 255, 0.85);
}

.drawer__close:hover {
  background: rgba(255, 255, 255, 0.1);
}

.drawer__nav {
  flex: 1;
  padding: 20px 14px;
  overflow-y: auto;
}

.drawer__label {
  padding: 0 10px 8px;
  color: var(--text-faint);
}

.drawer__label--spaced {
  padding-top: 22px;
}

.drawer__link {
  display: flex;
  min-height: 42px;
  align-items: center;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--text);
  font-size: 13.5px;
}

.drawer__link:hover {
  background: var(--surface-muted);
}

.drawer__link--active {
  background: var(--mint);
  color: var(--ink);
  font-weight: 500;
}

.drawer__user {
  flex: 0 0 auto;
  padding: 16px 18px calc(18px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--line);
}

.drawer__user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.drawer__user-text {
  display: grid;
  gap: 1px;
  min-width: 0;
}

.drawer__user-text strong {
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
}

.drawer__user-text span {
  color: var(--text-muted);
  font-size: 11px;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.22s ease;
}

.drawer-enter-active .drawer__panel,
.drawer-leave-active .drawer__panel {
  transition: transform 0.24s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .drawer__panel,
.drawer-leave-to .drawer__panel {
  transform: translateX(-100%);
}

@media (max-width: 1024px) {
  .site-header__inner {
    grid-template-columns: 1fr auto;
  }

  .site-nav {
    display: none;
  }

  .header-burger {
    display: grid;
  }

  .header-action {
    padding: 0 2px;
  }
}

@media (max-width: 720px) {
  .site-header__inner {
    padding: 0 14px;
  }

  .site-header__start {
    gap: 6px;
  }

  .header-burger {
    width: 42px;
    height: 42px;
    margin-left: -10px;
  }

  .header-action,
  .header-user {
    min-height: 44px;
  }

  .header-user__avatar {
    width: 30px;
    height: 30px;
  }

  .header-action__label {
    display: none;
  }

  .header-user__name,
  .header-user__chevron {
    display: none;
  }

  .site-header__actions {
    gap: 8px;
  }

  .popover,
  .popover--user {
    position: fixed;
    top: calc(var(--header-h) + 8px);
    right: 12px;
    left: 12px;
    width: auto;
    max-height: calc(100vh - var(--header-h) - 24px);
    overflow-y: auto;
  }
}
</style>
