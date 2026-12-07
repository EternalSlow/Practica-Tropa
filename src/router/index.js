import { createRouter, createWebHashHistory } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { layout: 'plain', title: 'Мои походы' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { layout: 'auth', title: 'Вход' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { layout: 'auth', title: 'Регистрация' },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { layout: 'workspace', title: 'Мой профиль' },
  },
  {
    path: '/trips',
    name: 'catalog',
    component: () => import('@/views/CatalogView.vue'),
    meta: { layout: 'workspace', title: 'Найти походы' },
  },
  {
    path: '/trips/new',
    name: 'trip-create',
    component: () => import('@/views/CreateTripView.vue'),
    meta: { layout: 'workspace', title: 'Новый поход' },
  },
  {
    path: '/trips/:id/edit',
    name: 'trip-edit',
    component: () => import('@/views/EditTripView.vue'),
    meta: { layout: 'workspace', title: 'Редактирование похода' },
  },
  {
    path: '/trips/:id/route',
    name: 'trip-route',
    component: () => import('@/views/RouteView.vue'),
    meta: { layout: 'workspace', title: 'Маршрут похода', tripSection: true, sectionTitle: 'Маршрут' },
  },
  {
    path: '/trips/:id/gear',
    name: 'trip-gear',
    component: () => import('@/views/GearView.vue'),
    meta: { layout: 'workspace', title: 'Чек-лист снаряжения', tripSection: true, sectionTitle: 'Снаряжение' },
  },
  {
    path: '/trips/:id/apply',
    name: 'trip-apply',
    component: () => import('@/views/ApplyView.vue'),
    meta: { layout: 'workspace', title: 'Подать заявку' },
  },
  {
    path: '/trips/:id/participants',
    name: 'trip-participants',
    component: () => import('@/views/ParticipantsView.vue'),
    meta: { layout: 'workspace', title: 'Управление участниками', tripSection: true, sectionTitle: 'Участники' },
  },
  {
    path: '/trips/:id/plan',
    name: 'trip-plan',
    component: () => import('@/views/PlanView.vue'),
    meta: { layout: 'workspace', title: 'План подготовки', tripSection: true, sectionTitle: 'План' },
  },
  {
    path: '/trips/:id/budget',
    name: 'trip-budget',
    component: () => import('@/views/BudgetView.vue'),
    meta: { layout: 'workspace', title: 'Бюджет похода', tripSection: true, sectionTitle: 'Бюджет' },
  },
  {
    path: '/trips/:id/messages',
    name: 'trip-messages',
    component: () => import('@/views/MessagesView.vue'),
    meta: { layout: 'workspace', title: 'Сообщения', tripSection: true, sectionTitle: 'Сообщения' },
  },
  {
    path: '/trips/:id/review',
    name: 'trip-review',
    component: () => import('@/views/ReviewView.vue'),
    meta: { layout: 'workspace', title: 'Оставить отзыв', tripSection: true, sectionTitle: 'Отзывы' },
  },
  {
    path: '/notifications',
    name: 'notifications',
    component: () => import('@/views/NotificationsView.vue'),
    meta: { layout: 'workspace', title: 'Уведомления' },
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('@/views/CalendarView.vue'),
    meta: { layout: 'workspace', title: 'Календарь' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { layout: 'plain', title: 'Страница не найдена' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const store = useAppStore()
  if (!store.state.signedIn && to.meta.layout !== 'auth') {
    return { name: 'login' }
  }
  return true
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — Тропа` : 'Тропа — планирование походов'
})

export default router
