<script setup>
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import ContextTabs from '@/components/layout/ContextTabs.vue'

const route = useRoute()
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main">К содержанию</a>
    <AppHeader />
    <div class="workspace">
      <AppSidebar />
      <main id="main" class="workspace__main">
        <ContextTabs v-if="route.meta.tripSection" />
        <slot />
      </main>
    </div>
  </div>
</template>
