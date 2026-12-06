<script setup>
import { useAppStore } from '@/stores/appStore'
import AppIcon from './AppIcon.vue'

const store = useAppStore()
</script>

<template>
  <Teleport to="body">
    <div class="toasts" aria-live="polite">
      <TransitionGroup name="toast">
        <button
          v-for="toast in store.state.toasts"
          :key="toast.id"
          type="button"
          class="toast"
          :class="`toast--${toast.tone}`"
          title="Скрыть уведомление"
          @click="store.dismissToast(toast.id)"
        >
          <span class="toast__icon">
            <AppIcon :name="toast.tone === 'danger' ? 'alert' : 'check'" :size="14" :stroke-width="2.2" />
          </span>
          <span class="toast__text">{{ toast.text }}</span>
        </button>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toasts {
  position: fixed;
  z-index: 130;
  right: 24px;
  bottom: 24px;
  display: flex;
  width: min(380px, calc(100vw - 32px));
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-size: 12.5px;
  line-height: 1.4;
  text-align: left;
  box-shadow: 0 18px 40px -18px rgba(6, 25, 20, 0.6);
  pointer-events: auto;
}

.toast--danger {
  background: var(--danger);
}

.toast__icon {
  display: grid;
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
}

.toast__text {
  min-width: 0;
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 900px) {
  .toasts {
    right: 16px;
    bottom: calc(16px + var(--tabbar-h) + env(safe-area-inset-bottom));
    left: 16px;
    width: auto;
  }
}
</style>
