<script setup>
import { nextTick, ref, watch } from 'vue'
import { getInitials } from '@/utils/format'

const props = defineProps({
  messages: { type: Array, default: () => [] },
})

const threadRef = ref(null)

function scrollToBottom() {
  const element = threadRef.value
  if (!element) return
  element.scrollTop = element.scrollHeight
}

watch(
  () => props.messages.length,
  async () => {
    await nextTick()
    scrollToBottom()
  },
)

defineExpose({ scrollToBottom })
</script>

<template>
  <div ref="threadRef" class="thread" role="log" aria-label="История сообщений">
    <p v-if="messages.length" class="thread__day">Сегодня</p>
    <p v-else class="thread__empty">Сообщений пока нет. Напишите первым.</p>
    <article
      v-for="message in messages"
      :key="message.id"
      class="message"
      :class="{ 'message--own': message.own }"
    >
      <span v-if="!message.own" class="avatar avatar--sm message__avatar">
        {{ getInitials(message.author) }}
      </span>
      <div class="message__content">
        <div class="message__meta">
          <span>{{ message.own ? 'Вы' : message.author.split(' ')[0] }}</span>
          <span class="message__time">{{ message.time }}</span>
        </div>
        <p class="message__bubble">{{ message.text }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.thread {
  display: flex;
  max-height: 430px;
  flex-direction: column;
  gap: 14px;
  padding: 4px 2px;
  overflow-y: auto;
  scrollbar-width: thin;
}

.thread__day {
  align-self: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-muted);
  color: var(--text-faint);
  font-size: 10.5px;
}

.thread__empty {
  padding: 28px 16px;
  border: 1px dashed var(--line-strong);
  border-radius: 10px;
  color: var(--text-muted);
  font-size: 12.5px;
  text-align: center;
}

.message {
  display: flex;
  max-width: 82%;
  align-items: flex-start;
  gap: 8px;
}

.message--own {
  align-self: flex-end;
  justify-content: flex-end;
}

.message__avatar {
  margin-top: 18px;
}

.message__content {
  min-width: 0;
}

.message__meta {
  display: flex;
  gap: 7px;
  margin-bottom: 4px;
  color: var(--text-muted);
  font-size: 10.5px;
}

.message--own .message__meta {
  justify-content: flex-end;
}

.message__time {
  color: var(--text-faint);
}

.message__bubble {
  padding: 10px 13px;
  border: 1px solid var(--line);
  border-radius: 2px 12px 12px 12px;
  background: var(--surface);
  color: var(--text);
  font-size: 12.5px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.message--own .message__bubble {
  border-color: #dbe6a9;
  border-radius: 12px 2px 12px 12px;
  background: var(--lime-soft);
  color: #2f3d12;
}

@media (max-width: 720px) {
  .thread {
    max-height: 380px;
  }

  .message {
    max-width: 92%;
  }

  .message__bubble {
    font-size: 13px;
  }
}
</style>
