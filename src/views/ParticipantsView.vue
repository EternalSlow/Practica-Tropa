<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { memberRoles } from '@/data/mockData'
import { formatDateRange } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import TeamRoster from '@/components/trips/TeamRoster.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip
const pending = store.pendingApplications
const activeMembers = store.activeMembers

const decisionChoices = [
  { value: 'approve', label: 'Принять в группу' },
  { value: 'reject', label: 'Отклонить заявку' },
]

const selectedId = ref('')
const form = reactive({ decision: 'approve', role: 'Участник', message: '' })

watch(
  pending,
  (list) => {
    if (!list.some((application) => application.id === selectedId.value)) {
      selectedId.value = list[0]?.id || ''
    }
  },
  { immediate: true },
)

const selectedApplication = computed(() =>
  pending.value.find((application) => application.id === selectedId.value),
)

const tripApplications = computed(() =>
  state.applications.filter((application) => application.tripId === trip.value.id),
)

const asideMembers = computed(() => activeMembers.value.slice(0, 1))
const asideApplications = computed(() => pending.value.slice(0, 2))

function resetForm() {
  form.decision = 'approve'
  form.role = 'Участник'
  form.message = ''
}

function saveDecision() {
  if (!selectedApplication.value) {
    store.notify('Нет заявок для рассмотрения', 'danger')
    return
  }
  store.decideApplication(selectedApplication.value.id, {
    decision: form.decision,
    role: form.role,
    message: form.message.trim(),
  })
  store.notify(form.decision === 'approve' ? 'Участник добавлен в группу' : 'Заявка отклонена')
  form.message = ''
}

function cancelDecision() {
  resetForm()
  selectedId.value = pending.value[0]?.id || ''
}

function acceptFromRoster(id) {
  store.decideApplication(id, { decision: 'approve', role: 'Участник', message: '' })
  store.notify('Участник добавлен в группу')
}

async function rejectFromRoster(id) {
  const application = pending.value.find((item) => item.id === id)
  if (!application) return
  const confirmed = await store.askConfirmation({
    title: 'Отклонить заявку?',
    message: `${application.name} получит уведомление об отказе. Заявку можно будет рассмотреть повторно.`,
    confirmLabel: 'Отклонить',
  })
  if (!confirmed) return
  store.decideApplication(id, { decision: 'reject', role: 'Участник', message: '' })
  store.notify('Заявка отклонена')
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Участники`"
      title="Управление участниками"
      description="Рассматривайте заявки и распределяйте роли в группе."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form v-if="pending.length" class="panel" @submit.prevent="saveDecision">
          <div class="panel__head">
            <h2 class="panel__title">Рассмотрение заявки</h2>
            <span class="badge badge--lime">{{ pending.length }} новых</span>
          </div>

          <div class="form-grid">
            <FormField label="Заявка" for-id="review-application">
              <div class="select-wrap">
                <select id="review-application" v-model="selectedId" class="select">
                  <option v-for="application in pending" :key="application.id" :value="application.id">
                    {{ application.name }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Решение" for-id="review-decision">
              <div class="select-wrap">
                <select id="review-decision" v-model="form.decision" class="select">
                  <option v-for="choice in decisionChoices" :key="choice.value" :value="choice.value">
                    {{ choice.label }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Роль" for-id="review-role">
              <div class="select-wrap">
                <select id="review-role" v-model="form.role" class="select">
                  <option v-for="role in memberRoles" :key="role" :value="role">{{ role }}</option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Сообщение участнику" for-id="review-message">
              <textarea
                id="review-message"
                v-model="form.message"
                class="textarea"
                rows="3"
                placeholder="Например, добро пожаловать! Проверьте список снаряжения."
              />
            </FormField>
          </div>

          <div v-if="selectedApplication" class="review-note">
            <span class="badge badge--mint">{{ selectedApplication.summary }}</span>
            <span>{{ selectedApplication.comment }}</span>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Сохранить решение</button>
            <button type="button" class="btn btn--outline" @click="cancelDecision">Отмена</button>
          </div>
        </form>

        <section v-else class="panel">
          <div class="empty">
            <span class="empty__icon">
              <AppIcon name="users" :size="22" />
            </span>
            <p class="empty__title">Заявки рассмотрены</p>
            <p class="empty__text">
              Новых заявок нет. Когда кто-то захочет присоединиться, заявка появится здесь.
            </p>
          </div>
        </section>

        <section class="panel">
          <div class="panel__head">
            <div>
              <h2 class="panel__title">Команда похода</h2>
              <p class="panel__subtitle">
                {{ activeMembers.length }} из {{ trip.capacity }} мест занято ·
                {{ formatDateRange(trip.startDate, trip.endDate) }}
              </p>
            </div>
          </div>
          <TeamRoster
            :members="state.members"
            :applications="tripApplications"
            @accept="acceptFromRoster"
            @reject="rejectFromRoster"
          />
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="`Команда · ${activeMembers.length} из ${trip.capacity}`">
          <div class="summary__rows">
            <div v-for="member in asideMembers" :key="member.id" class="summary-row">
              <span class="summary-row__value">{{ member.name }}</span>
              <span class="summary-row__label">{{ member.role.toLowerCase() }}</span>
            </div>
            <div v-for="application in asideApplications" :key="application.id" class="summary-row">
              <span class="summary-row__value">{{ application.name }}</span>
              <span class="summary-row__label">на рассмотрении</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.review-note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  margin-top: 18px;
  border-radius: var(--radius-sm);
  background: var(--surface-muted);
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.5;
}
</style>
