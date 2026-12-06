<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BrandLogo from '@/components/layout/BrandLogo.vue'

const route = useRoute()

const switchLink = computed(() => {
  if (route.name === 'login') return { to: '/register', label: 'Создать аккаунт' }
  return { to: '/login', label: 'Войти' }
})
</script>

<template>
  <div class="app-shell auth-shell">
    <a class="skip-link" href="#main">К содержанию</a>
    <header class="auth-header">
      <div class="auth-header__inner">
        <BrandLogo />
        <RouterLink :to="switchLink.to" class="auth-header__link">{{ switchLink.label }}</RouterLink>
      </div>
    </header>
    <main id="main" class="auth-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.auth-shell {
  background: var(--cream);
}

.auth-header {
  background: var(--ink);
}

.auth-header__inner {
  display: flex;
  width: min(1120px, calc(100% - var(--page-x) * 2));
  height: var(--header-h);
  align-items: center;
  justify-content: space-between;
  margin: 0 auto;
}

.auth-header__link {
  color: rgba(255, 255, 255, 0.9);
  font-size: 12.5px;
  text-decoration: underline;
  text-decoration-color: rgba(226, 242, 142, 0.55);
  text-underline-offset: 4px;
}

.auth-header__link:hover {
  color: var(--lime);
}

.auth-main {
  flex: 1;
}
</style>
