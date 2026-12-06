<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useAppStore } from '@/stores/appStore'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import MessageThread from '@/components/trips/MessageThread.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip

const form = reactive({
  channel: 'Группа похода',
  text: '',
})

const errors = reactive({ text: '' })
const threadRef = ref(null)

const participantsLabel = computed(
  () => `${trip.value.joined} из ${trip.value.capacity} участников`,
)

const visibleMessages = computed(() =>
  state.messages.filter((message) => (message.channel || 'Группа похода') === form.channel),
)
const latest = computed(() => visibleMessages.value.slice(-2))
const channelHint = computed(() =>
  form.channel === 'Группа похода' ? `Общий канал · ${participantsLabel.value}` : 'Личный канал с организатором',
)

function shortName(name) {
  return name.split(' ')[0]
}

async function submit() {
  errors.text = ''
  if (!form.text.trim()) {
    errors.text = 'Напишите сообщение'
    return
  }
  store.addMessage({ text: form.text.trim(), channel: form.channel })
  form.text = ''
  store.notify('Сообщение отправлено')
  await nextTick()
  threadRef.value?.scrollToBottom()
}

function cancel() {
  form.text = ''
  errors.text = ''
}

watch(
  () => form.channel,
  async () => {
    await nextTick()
    threadRef.value?.scrollToBottom()
  },
)
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Сообщения`"
      title="Сообщения"
      description="Договаривайтесь о деталях похода в чате группы."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Новое сообщение</h2>
          </div>

          <div class="form-grid">
            <FormField label="Канал" for-id="message-channel">
              <div class="select-wrap">
                <select id="message-channel" v-model="form.channel" class="select">
                  <option value="Группа похода">Группа похода</option>
                  <option value="Организатору">Организатору</option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Сообщение" :error="errors.text" for-id="message-text">
              <textarea
                id="message-text"
                v-model="form.text"
                class="textarea"
                rows="4"
                placeholder="Например, предлагаю встретиться у турбазы в 09:30"
                @input="errors.text = ''"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">
              <AppIcon name="send" :size="15" />
              Отправить сообщение
            </button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>

        <section class="panel">
          <div class="panel__head">
            <div>
              <h2 class="panel__title">{{ form.channel }}</h2>
              <p class="panel__subtitle">{{ channelHint }}</p>
            </div>
            <span class="badge badge--mint">Онлайн</span>
          </div>
          <MessageThread ref="threadRef" :messages="visibleMessages" />
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="form.channel">
          <div v-if="latest.length" class="chat-mini-list">
            <div
              v-for="message in latest"
              :key="message.id"
              class="chat-mini"
              :class="{ 'chat-mini--own': message.own }"
            >
              <span class="chat-mini__meta">
                {{ shortName(message.author) }} · {{ message.time }}
              </span>
              <p class="chat-mini__text">{{ message.text }}</p>
            </div>
          </div>
          <p v-else class="summary__lead">Сообщений в этом канале пока нет.</p>
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Участников в группе</span>
              <span class="summary-row__value">{{ participantsLabel }}</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.chat-mini-list {
  display: grid;
  gap: 8px;
  margin-top: 14px;
}

.chat-mini {
  max-width: 92%;
  padding: 10px 12px;
  border: 1px solid rgba(19, 59, 50, 0.08);
  border-radius: 2px 10px 10px 10px;
  background: rgba(255, 255, 255, 0.62);
}

.chat-mini--own {
  justify-self: end;
  border-color: rgba(120, 140, 40, 0.16);
  border-radius: 10px 2px 10px 10px;
  background: var(--lime-soft);
}

.chat-mini__meta {
  display: block;
  margin-bottom: 3px;
  color: var(--text-muted);
  font-size: 9.5px;
}

.chat-mini__text {
  color: var(--ink);
  font-size: 11.5px;
  line-height: 1.45;
}

@media (max-width: 720px) {
  .chat-mini__text {
    font-size: 12px;
  }
}
</style>
