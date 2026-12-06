<script setup>
import { computed, reactive } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { formatDateRange, formatNumber, memberPlural } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const trip = computed(() => store.getTrip(String(route.params.id)) || store.primaryTrip.value)

const initial = {
  title: trip.value.title,
  region: trip.value.region,
  startDate: trip.value.startDate,
  endDate: trip.value.endDate,
  capacity: trip.value.capacity,
  description: trip.value.description,
}

const form = reactive({ ...initial })
const errors = reactive({ title: '', region: '', dates: '', capacity: '' })

const statusTitle = computed(() =>
  trip.value.status === 'draft' ? 'Черновик похода' : 'Поход опубликован',
)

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
  if (!form.capacity || form.capacity < trip.value.joined) {
    errors.capacity = `В группе уже ${trip.value.joined} ${memberPlural(trip.value.joined)}`
  } else if (form.capacity > 20) {
    errors.capacity = 'Не больше 20 участников'
  }
  return !errors.title && !errors.region && !errors.dates && !errors.capacity
}

async function submit() {
  if (!validate()) return
  store.updateTrip(trip.value.id, {
    title: form.title.trim(),
    region: form.region.trim(),
    startDate: form.startDate,
    endDate: form.endDate,
    capacity: Number(form.capacity),
    description: form.description.trim(),
  })
  store.notify('Изменения сохранены')
  await router.push(`/trips/${trip.value.id}/route`)
}

function reset() {
  Object.assign(form, initial)
  errors.title = ''
  errors.region = ''
  errors.dates = ''
  errors.capacity = ''
  store.notify('Изменения отменены')
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Мои походы"
      title="Редактировать поход"
      description="Измените даты, вместимость или описание — команда увидит обновления."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Основные сведения</h2>
          </div>

          <div class="form-grid">
            <FormField label="Название похода" :error="errors.title" for-id="edit-title">
              <input
                id="edit-title"
                v-model="form.title"
                class="input"
                type="text"
                @input="errors.title = ''"
              />
            </FormField>

            <FormField label="Регион" :error="errors.region" for-id="edit-region">
              <input
                id="edit-region"
                v-model="form.region"
                class="input"
                type="text"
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

            <FormField label="Мест в группе" :error="errors.capacity" for-id="edit-capacity">
              <input
                id="edit-capacity"
                v-model.number="form.capacity"
                class="input"
                type="number"
                min="2"
                max="20"
                inputmode="numeric"
                @input="errors.capacity = ''"
              />
            </FormField>

            <FormField label="Описание" for-id="edit-description">
              <textarea
                id="edit-description"
                v-model="form.description"
                class="textarea"
                rows="4"
                placeholder="Коротко о маршруте, сложности и ночёвках"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Сохранить изменения</button>
            <button type="button" class="btn btn--outline" @click="reset">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="statusTitle">
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Мест занято</span>
              <span class="summary-row__value">
                {{ trip.joined }} из {{ trip.capacity }} {{ memberPlural(trip.capacity) }}
              </span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Даты</span>
              <span class="summary-row__value">{{ formatDateRange(trip.startDate, trip.endDate) }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Длительность</span>
              <span class="summary-row__value">{{ formatNumber(trip.distance) }} км · {{ trip.difficulty.toLowerCase() }} сложность</span>
            </div>
          </div>
          <template #footer>
            <RouterLink :to="`/trips/${trip.id}/route`" class="btn btn--outline btn--block btn--sm">
              Просмотреть поход
            </RouterLink>
          </template>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>
