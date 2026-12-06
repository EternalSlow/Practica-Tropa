<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'

const store = useAppStore()
const router = useRouter()

const form = reactive({
  title: 'Архыз: к Софийским озёрам',
  region: 'Карачаево-Черкесия',
  startDate: '2027-09-12',
  endDate: '2027-09-14',
  capacity: 8,
  description: '',
})

const errors = reactive({
  title: '',
  region: '',
  dates: '',
  capacity: '',
})

function validate() {
  errors.title = ''
  errors.region = ''
  errors.dates = ''
  errors.capacity = ''
  if (form.title.trim().length < 3) errors.title = 'Название должно содержать минимум 3 символа'
  if (!form.region.trim()) errors.region = 'Укажите регион'
  if (!form.startDate || !form.endDate) {
    errors.dates = 'Укажите даты старта и финиша'
  } else if (form.endDate < form.startDate) {
    errors.dates = 'Дата финиша не может быть раньше старта'
  }
  if (!form.capacity || form.capacity < 2 || form.capacity > 20) {
    errors.capacity = 'В группе может быть от 2 до 20 участников'
  }
  return !errors.title && !errors.region && !errors.dates && !errors.capacity
}

async function submit() {
  if (!validate()) return
  const trip = store.createTrip(form)
  store.notify('Черновик похода создан')
  await router.push(`/trips/${trip.id}/edit`)
}

function cancel() {
  router.push('/')
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Мои походы"
      title="Новый поход"
      description="Начните с основных сведений. Маршрут и команду можно добавить позже."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Основные сведения</h2>
          </div>

          <div class="form-grid">
            <FormField label="Название похода" :error="errors.title" for-id="trip-title">
              <input
                id="trip-title"
                v-model="form.title"
                class="input"
                type="text"
                placeholder="Например, Архыз: к Софийским озёрам"
                @input="errors.title = ''"
              />
            </FormField>

            <FormField label="Регион" :error="errors.region" for-id="trip-region">
              <input
                id="trip-region"
                v-model="form.region"
                class="input"
                type="text"
                placeholder="Карачаево-Черкесия"
                @input="errors.region = ''"
              />
            </FormField>

            <FormField label="Даты похода" :error="errors.dates">
              <div class="date-range">
                <input
                  v-model="form.startDate"
                  class="input"
                  type="date"
                  aria-label="Дата старта похода"
                  @input="errors.dates = ''"
                />
                <span class="date-range__dash" aria-hidden="true">—</span>
                <input
                  v-model="form.endDate"
                  class="input"
                  type="date"
                  aria-label="Дата финиша похода"
                  @input="errors.dates = ''"
                />
              </div>
            </FormField>

            <FormField
              label="Мест в группе"
              :error="errors.capacity"
              hint="Включая организатора"
              for-id="trip-capacity"
            >
              <input
                id="trip-capacity"
                v-model.number="form.capacity"
                class="input"
                type="number"
                min="2"
                max="20"
                inputmode="numeric"
                @input="errors.capacity = ''"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Создать черновик</button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard title="Что дальше?">
          <p class="summary__lead">Заполните шаг за шагом — данные можно менять в любой момент.</p>
          <div class="steps">
            <div class="steps__item steps__item--active">
              <span class="steps__num">01</span>
              <span class="steps__label">Основные сведения</span>
            </div>
            <div class="steps__item">
              <span class="steps__num">02</span>
              <span class="steps__label">Маршрут и снаряжение</span>
            </div>
            <div class="steps__item">
              <span class="steps__num">03</span>
              <span class="steps__label">Проверка и публикация</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.steps {
  margin-top: 16px;
}

.steps__item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
  color: var(--text-muted);
  font-size: 12.5px;
}

.steps__num {
  color: var(--text-faint);
  font-size: 10px;
  letter-spacing: 0.08em;
}

.steps__item--active {
  color: var(--ink);
  font-weight: 500;
}

.steps__item--active .steps__num {
  color: var(--ink);
}

.steps__label {
  min-width: 0;
}
</style>
