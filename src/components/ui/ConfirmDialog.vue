<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/appStore'
import AppIcon from './AppIcon.vue'
import BaseModal from './BaseModal.vue'

const store = useAppStore()
const confirmation = computed(() => store.state.confirmation)

function close() {
  store.resolveConfirmation(false)
}

function confirm() {
  store.resolveConfirmation(true)
}
</script>

<template>
  <BaseModal :open="Boolean(confirmation)" :title="confirmation?.title || ''" @close="close">
    <template v-if="confirmation">
      <div class="confirm">
        <span class="confirm__icon" :class="{ 'confirm__icon--danger': confirmation.tone === 'danger' }">
          <AppIcon :name="confirmation.tone === 'danger' ? 'alert' : 'info'" :size="20" />
        </span>
        <p class="confirm__text">{{ confirmation.message }}</p>
      </div>
      <div class="confirm__actions">
        <button type="button" class="btn btn--outline" @click="close">
          {{ confirmation.cancelLabel }}
        </button>
        <button
          type="button"
          class="btn"
          :class="confirmation.tone === 'danger' ? 'btn--danger' : 'btn--primary'"
          data-autofocus
          @click="confirm"
        >
          {{ confirmation.confirmLabel }}
        </button>
      </div>
    </template>
  </BaseModal>
</template>

<style scoped>
.confirm {
  display: flex;
  gap: 13px;
  padding: 18px 0 4px;
}

.confirm__icon {
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  background: var(--mint);
  color: var(--ink);
}

.confirm__icon--danger {
  background: var(--danger-soft);
  color: var(--danger);
}

.confirm__text {
  padding-top: 2px;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.55;
}

.confirm__actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}

@media (max-width: 560px) {
  .confirm__actions {
    flex-direction: column-reverse;
  }

  .confirm__actions .btn {
    width: 100%;
    min-height: 46px;
  }
}
</style>
