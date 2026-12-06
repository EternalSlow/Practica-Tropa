<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main">К содержанию</a>
    <AppHeader />
    <main id="main" class="plain-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.plain-main {
  min-width: 0;
  flex: 1;
}
</style>
