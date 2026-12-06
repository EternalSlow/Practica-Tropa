<script setup>
import { computed, reactive } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { experienceOptions } from '@/data/mockData'
import { formatDateRange, formatNumber, formatShortDate, placePlural } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import BaseCheckbox from '@/components/ui/BaseCheckbox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const trip = computed(() => store.getTrip(String(route.params.id)) || store.primaryTrip.value)
const application = computed(() => store.findMyApplication(trip.value.id))
const freeSeats = computed(() => Math.max(0, trip.value.capacity - trip.value.joined))

const applicationStatus = computed(() => {
  if (application.value?.status === 'approved') {
    return {
      badge: 'Принята в группу',
      tone: 'badge--lime',
      heading: 'Заявка принята',
      message: 'Вы в группе! Организатор свяжется с вами в сообщениях похода.',
    }
  }
  if (application.value?.status === 'rejected') {
    return {
      badge: 'Отклонена',
      tone: 'badge--danger',
      heading: 'Заявка отклонена',
      message: 'Организатор отклонил заявку. Можно выбрать другой маршрут в каталоге.',
    }
  }
  return {
    badge: 'На рассмотрении',
    tone: 'badge--mint',
    heading: 'Заявка отправлена',
    message: 'Организатор рассмотрит её в ближайшее время и свяжется с вами в сообщениях группы.',
  }
})

const form = reactive({
  experience: 'Несколько походов выходного дня',
  comment: 'Есть палатка на двоих. Могу взять часть общего снаряжения.',
  datesConfirmed: true,
})

const errors = reactive({ experience: '', dates: '' })

function validate() {
  errors.experience = ''
  errors.dates = ''
  if (!form.experience) errors.experience = 'Выберите свой походный опыт'
  if (!form.datesConfirmed) errors.dates = 'Подтвердите доступность на все даты похода'
  return !errors.experience && !errors.dates
}

function submit() {
  if (!validate()) return
  store.submitApplication(trip.value.id, {
    experience: form.experience,
    comment: form.comment.trim(),
    datesConfirmed: form.datesConfirmed,
  })
  store.notify('Заявка отправлена организатору')
}

async function withdraw() {
  if (!application.value) return
  const confirmed = await store.askConfirmation({
    title: 'Отозвать заявку?',
    message: 'Организатор получит уведомление. Позже можно подать новую заявку на этот поход.',
    confirmLabel: 'Отозвать',
  })
  if (!confirmed) return
  store.withdrawApplication(application.value.id)
  store.notify('Заявка отозвана')
}

function goBack() {
  router.push('/trips')
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Найти походы"
      title="Подать заявку"
      description="Расскажите организатору о своём опыте и подтвердите доступность на все даты."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <section v-if="application" class="panel applied">
          <span class="applied__icon">
            <AppIcon name="check" :size="24" :stroke-width="2.2" />
          </span>
          <h2 class="applied__title">{{ applicationStatus.heading }}</h2>
          <p class="applied__text">{{ applicationStatus.message }}</p>
          <div class="applied__summary">
            <span class="badge" :class="applicationStatus.tone">{{ applicationStatus.badge }}</span>
            <span class="muted">Подана {{ formatShortDate(application.submitted, true) }}</span>
          </div>
          <div class="form-actions">
            <button
              v-if="application.status === 'pending'"
              type="button"
              class="btn btn--outline applied__cancel"
              @click="withdraw"
            >
              Отменить заявку
            </button>
            <RouterLink to="/" class="btn btn--primary">К моим походам</RouterLink>
          </div>
        </section>

        <form v-else class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Данные заявки</h2>
          </div>

          <div class="form-grid">
            <FormField label="Походный опыт" :error="errors.experience" for-id="apply-experience">
              <div class="select-wrap">
                <select
                  id="apply-experience"
                  v-model="form.experience"
                  class="select"
                  @change="errors.experience = ''"
                >
                  <option v-for="option in experienceOptions" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Комментарий организатору" for-id="apply-comment">
              <textarea
                id="apply-comment"
                v-model="form.comment"
                class="textarea"
                rows="4"
                placeholder="Что важно знать о вас и вашем снаряжении"
              />
            </FormField>

            <div class="field" :class="{ 'field--error': errors.dates }">
              <div class="check-group">
                <BaseCheckbox
                  v-model="form.datesConfirmed"
                  :label="`Могу участвовать ${formatDateRange(trip.startDate, trip.endDate, { withYear: false })}`"
                  @update:model-value="errors.dates = ''"
                />
              </div>
              <p v-if="errors.dates" class="field__error" role="alert">
                <AppIcon name="alert" :size="13" />
                <span>{{ errors.dates }}</span>
              </p>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Отправить заявку</button>
            <button type="button" class="btn btn--outline" @click="goBack">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="application ? applicationStatus.badge : trip.title">
          <p v-if="!application" class="summary__lead">{{ trip.description }}</p>
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Даты</span>
              <span class="summary-row__value">{{ formatDateRange(trip.startDate, trip.endDate) }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Маршрут</span>
              <span class="summary-row__value">
                {{ formatNumber(trip.distance) }} км · {{ trip.difficulty.toLowerCase() }} сложность
              </span>
            </div>
            <div v-if="!application" class="summary-row">
              <span class="summary-row__value">
                {{ freeSeats }} {{ placePlural(freeSeats) }} до рассмотрения заявок
              </span>
            </div>
            <div v-if="application" class="summary-row">
              <span class="summary-row__label">Статус</span>
              <span class="summary-row__value">Ожидает решения организатора</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.applied {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.applied__icon {
  display: grid;
  width: 52px;
  height: 52px;
  place-items: center;
  border-radius: 50%;
  background: var(--lime);
  color: var(--ink);
}

.applied__title {
  margin-top: 18px;
  color: var(--ink);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.applied__text {
  max-width: 460px;
  margin-top: 8px;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.applied__summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  font-size: 11.5px;
}

.applied__cancel {
  color: var(--danger);
  border-color: var(--danger-line);
}

.applied__cancel:hover {
  border-color: var(--danger);
  background: var(--danger-soft);
}
</style>
