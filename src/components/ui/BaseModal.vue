<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' },
})

const emit = defineEmits(['close'])

const cardRef = ref(null)
let previousOverflow = ''
let previousActiveElement = null

function close() {
  emit('close')
}

function handleKeydown(event) {
  if (!props.open) return
  if (event.key === 'Escape') {
    close()
    return
  }
  if (event.key !== 'Tab') return
  const focusable = cardRef.value?.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )
  if (!focusable?.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousActiveElement = document.activeElement
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', handleKeydown)
      await nextTick()
      const target = cardRef.value?.querySelector('[data-autofocus]')
      if (target instanceof HTMLElement) target.focus()
      return
    }
    document.body.style.overflow = previousOverflow
    document.removeEventListener('keydown', handleKeydown)
    if (previousActiveElement instanceof HTMLElement) previousActiveElement.focus()
    previousActiveElement = null
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" @mousedown.self="close">
        <div
          ref="cardRef"
          class="modal__card"
          :class="`modal__card--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <div class="modal__head">
            <h2 class="modal__title">{{ title }}</h2>
            <button class="modal__close" type="button" aria-label="Закрыть окно" @click="close">
              <AppIcon name="close" :size="16" />
            </button>
          </div>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  z-index: 120;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(10, 36, 29, 0.48);
  backdrop-filter: blur(3px);
}

.modal__card {
  width: 100%;
  max-width: 440px;
  max-height: calc(100vh - 40px);
  padding: 24px;
  overflow-y: auto;
  border-radius: 16px;
  background: var(--surface);
  box-shadow: 0 34px 90px -28px rgba(6, 25, 20, 0.65);
}

.modal__card--lg {
  max-width: 560px;
}

.modal__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.modal__title {
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.modal__close {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  color: var(--text-muted);
  transition: background 0.16s ease, color 0.16s ease;
}

.modal__close:hover {
  background: var(--mint);
  color: var(--ink);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.18s ease;
}

.modal-enter-active .modal__card,
.modal-leave-active .modal__card {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal__card,
.modal-leave-to .modal__card {
  opacity: 0;
  transform: translateY(10px) scale(0.985);
}

@media (max-width: 560px) {
  .modal {
    padding: 14px;
  }

  .modal__card {
    padding: 20px 18px;
    border-radius: 14px;
  }

  .modal__title {
    font-size: 18px;
  }
}
</style>
