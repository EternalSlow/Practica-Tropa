<script setup>
import { reactive } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { channelOptions, eventOptions, reminderOptions } from '@/data/mockData'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import BaseCheckbox from '@/components/ui/BaseCheckbox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const unreadCount = store.unreadCount

const prefs = reactive({
  events: state.preferences.events,
  reminder: state.preferences.reminder,
  channels: { ...state.preferences.channels },
})

function save() {
  store.savePreferences({
    events: prefs.events,
    reminder: prefs.reminder,
    channels: prefs.channels,
  })
  store.notify('Настройки уведомлений сохранены')
}

function reset() {
  prefs.events = state.preferences.events
  prefs.reminder = state.preferences.reminder
  prefs.channels = { ...state.preferences.channels }
  store.notify('Настройки отменены')
}

function markAllRead() {
  store.markAllNotificationsRead()
  store.notify('Все уведомления прочитаны')
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Уведомления"
      title="Уведомления"
      description="Выберите, какие события вы хотите получать."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" @submit.prevent="save">
          <div class="panel__head">
            <h2 class="panel__title">Предпочтения</h2>
          </div>

          <div class="form-grid">
            <FormField label="События" for-id="prefs-events">
              <div class="select-wrap">
                <select id="prefs-events" v-model="prefs.events" class="select">
                  <option v-for="option in eventOptions" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <div class="field">
              <span class="field__label">Каналы доставки</span>
              <div class="check-group">
                <BaseCheckbox
                  v-for="channel in channelOptions"
                  :key="channel.key"
                  v-model="prefs.channels[channel.key]"
                  :label="channel.label"
                />
              </div>
            </div>

            <FormField label="Напоминания о задачах" for-id="prefs-reminder">
              <div class="select-wrap">
                <select id="prefs-reminder" v-model="prefs.reminder" class="select">
                  <option v-for="option in reminderOptions" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Сохранить настройки</button>
            <button type="button" class="btn btn--outline" @click="reset">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard title="Последние уведомления">
          <ul class="notification-list">
            <li
              v-for="notification in state.notifications"
              :key="notification.id"
              class="notification"
            >
              <span class="notification__dot" :class="{ 'notification__dot--unread': notification.unread }" />
              <span class="notification__body">
                <span class="notification__text">{{ notification.text }}</span>
                <span class="notification__date">{{ notification.date }}</span>
              </span>
            </li>
          </ul>
          <template #footer>
            <button
              type="button"
              class="btn btn--outline btn--block btn--sm"
              :disabled="!unreadCount"
              @click="markAllRead"
            >
              Отметить прочитанными
            </button>
          </template>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.notification-list {
  display: grid;
  margin-top: 14px;
}

.notification {
  display: flex;
  gap: 10px;
  padding: 12px 0;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
}

.notification__dot {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--line-strong);
}

.notification__dot--unread {
  background: var(--ink);
}

.notification__body {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.notification__text {
  color: var(--ink);
  font-size: 12px;
  line-height: 1.45;
}

.notification__date {
  color: var(--text-muted);
  font-size: 10.5px;
}
</style>
