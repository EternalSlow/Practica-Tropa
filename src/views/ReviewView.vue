<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { ratingLabels } from '@/data/mockData'
import { formatDate, formatDateRange, formatNumber } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import RatingInput from '@/components/ui/RatingInput.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const route = useRoute()
const state = store.state

const tripId = ref(String(route.params.id || store.primaryTrip.value.id))
const trip = computed(() => store.getTrip(tripId.value) || store.primaryTrip.value)
const existing = computed(() =>
  state.review && state.review.tripId === tripId.value ? state.review : null,
)

const rating = ref(existing.value?.rating || 5)
const text = ref(existing.value?.text || '')
const errors = reactive({ text: '' })

const ratingLabel = computed(() => ratingLabels[rating.value])
const submitLabel = computed(() => (existing.value ? 'Обновить отзыв' : 'Опубликовать отзыв'))

function submit() {
  errors.text = ''
  if (text.value.trim().length < 10) {
    errors.text = 'Расскажите подробнее — минимум 10 символов'
    return
  }
  store.publishReview({
    tripId: tripId.value,
    rating: rating.value,
    text: text.value.trim(),
  })
  store.notify('Спасибо! Отзыв опубликован')
}

function reset() {
  rating.value = existing.value?.rating || 5
  text.value = existing.value?.text || ''
  errors.text = ''
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Отзывы`"
      title="Оставить отзыв"
      description="Поделитесь впечатлениями после завершённого похода."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Оценка похода</h2>
          </div>

          <div class="form-grid">
            <FormField label="Поход" for-id="review-trip">
              <div class="select-wrap">
                <select id="review-trip" v-model="tripId" class="select">
                  <option v-for="option in state.trips" :key="option.id" :value="option.id">
                    {{ option.title }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <div class="field">
              <span class="field__label">Оценка</span>
              <RatingInput v-model="rating" :label="ratingLabel" />
            </div>

            <FormField
              label="Отзыв"
              :error="errors.text"
              hint="Минимум 10 символов"
              for-id="review-text"
            >
              <textarea
                id="review-text"
                v-model="text"
                class="textarea"
                rows="4"
                placeholder="Отличная организация. На перевале аптечка была собрана правильно."
                @input="errors.text = ''"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">{{ submitLabel }}</button>
            <button type="button" class="btn btn--outline" @click="reset">Отмена</button>
          </div>
        </form>

        <div v-if="existing" class="info-box info-box--lime">
          <AppIcon class="info-box__icon" name="star" :size="16" />
          <span>
            Отзыв опубликован {{ formatDate(existing.date) }} с оценкой {{ existing.rating }} из 5.
          </span>
        </div>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard title="Поход завершён">
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Поход</span>
              <span class="summary-row__value">{{ trip.title }}</span>
            </div>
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
          </div>
          <p class="summary__lead">
            Отзыв относится к прошедшему походу. Организатор увидит его в профиле.
          </p>
          <template v-if="existing" #footer>
            <div class="review-published">
              <span class="badge badge--lime">Опубликован</span>
              <span class="review-published__rating">{{ existing.rating }} из 5</span>
            </div>
          </template>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.review-published {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.review-published__rating {
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
}
</style>
