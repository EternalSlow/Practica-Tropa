<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PlainLayout from '@/layouts/PlainLayout.vue'
import WorkspaceLayout from '@/layouts/WorkspaceLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import MobileTabBar from '@/components/layout/MobileTabBar.vue'
import ToastStack from '@/components/ui/ToastStack.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'

const route = useRoute()

const layouts = {
  plain: PlainLayout,
  workspace: WorkspaceLayout,
  auth: AuthLayout,
}

const layout = computed(() => layouts[route.meta.layout] || PlainLayout)
const showTabBar = computed(() => route.meta.layout !== 'auth')
</script>

<template>
  <component :is="layout">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </component>
  <MobileTabBar v-if="showTabBar" />
  <ToastStack />
  <ConfirmDialog />
</template>
