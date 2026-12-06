<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { formatNumber } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import ElevationChart from '@/components/dashboard/ElevationChart.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const trip = computed(() => store.getTrip(String(route.params.id)) || store.primaryTrip.value)

const points = ref(store.state.route.points.map((point) => ({ ...point })))
const distance = ref(store.state.route.distance)
const errors = reactive({ start: '', finish: '', distance: '' })

const startPoint = computed(() => points.value.find((point) => point.kind === 'start'))
const finishPoint = computed(() => points.value.find((point) => point.kind === 'finish'))
const middlePoints = computed(() => points.value.filter((point) => point.kind === 'middle'))

const orderedPoints = computed(() =>
  [startPoint.value, ...middlePoints.value, finishPoint.value].filter(Boolean),
)

const chartValues = computed(() => {
  const count = Math.max(6, orderedPoints.value.length + 4)
  return Array.from({ length: count }, (_, index) => 30 + index * 7 + Math.round(Math.sin(index * 1.3) * 12))
})

function addPoint() {
  const point = { id: `point-${Date.now()}`, title: '', kind: 'middle' }
  const finishIndex = points.value.findIndex((item) => item.kind === 'finish')
  points.value.splice(finishIndex === -1 ? points.value.length : finishIndex, 0, point)
  nextTick(() => document.getElementById(point.id)?.focus())
}

function removePoint(id) {
  points.value = points.value.filter((point) => point.id !== id)
}

function validate() {
  errors.start = ''
  errors.finish = ''
  errors.distance = ''
  if (!startPoint.value?.title.trim()) errors.start = 'Укажите точку старта'
  if (!finishPoint.value?.title.trim()) errors.finish = 'Укажите точку финиша'
  if (!Number(distance.value) || Number(distance.value) <= 0) {
    errors.distance = 'Расстояние должно быть больше нуля'
  }
  return !errors.start && !errors.finish && !errors.distance
}

function save() {
  if (!validate()) return
  const payload = points.value
    .filter((point) => point.kind !== 'middle' || point.title.trim())
    .map((point) => ({ ...point, title: point.title.trim() }))
  store.saveRoute(payload, Number(distance.value))
  store.notify('Маршрут сохранён')
}

function cancel() {
  points.value = store.state.route.points.map((point) => ({ ...point }))
  distance.value = store.state.route.distance
  errors.start = ''
  errors.finish = ''
  errors.distance = ''
  store.notify('Изменения отменены')
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Маршрут`"
      title="Маршрут похода"
      description="Настройте точки маршрута и параметры перехода."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="save">
          <div class="panel__head">
            <h2 class="panel__title">Точки и расстояние</h2>
          </div>

          <div class="form-grid">
            <FormField label="Точка старта" :error="errors.start" for-id="route-start">
              <input
                id="route-start"
                v-model="startPoint.title"
                class="input"
                type="text"
                placeholder="Где начинается маршрут"
                @input="errors.start = ''"
              />
            </FormField>

            <FormField
              v-for="(point, index) in middlePoints"
              :key="point.id"
              :label="middlePoints.length > 1 ? `Промежуточная точка ${index + 1}` : 'Промежуточная точка'"
            >
              <div class="point-input">
                <input
                  :id="point.id"
                  v-model="point.title"
                  class="input"
                  type="text"
                  placeholder="Название перевала или стоянки"
                />
                <button
                  type="button"
                  class="point-input__remove"
                  aria-label="Удалить промежуточную точку"
                  @click="removePoint(point.id)"
                >
                  <AppIcon name="close" :size="15" />
                </button>
              </div>
            </FormField>

            <FormField label="Точка финиша" :error="errors.finish" for-id="route-finish">
              <input
                id="route-finish"
                v-model="finishPoint.title"
                class="input"
                type="text"
                placeholder="Куда выходим"
                @input="errors.finish = ''"
              />
            </FormField>

            <button type="button" class="add-point" @click="addPoint">
              <AppIcon name="plus" :size="14" />
              Добавить точку
            </button>

            <FormField label="Расстояние, км" :error="errors.distance" for-id="route-distance">
              <input
                id="route-distance"
                v-model.number="distance"
                class="input"
                type="number"
                min="0"
                step="0.1"
                inputmode="decimal"
                @input="errors.distance = ''"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Сохранить маршрут</button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard label="Интерактивная схема" title="Схема маршрута">
          <div class="route-chart">
            <ElevationChart
              :values="chartValues"
              tone="dark"
              :label="`Схема маршрута: ${orderedPoints.map((point) => point.title).join(', ')}`"
            />
          </div>

          <ol class="route-points">
            <li v-for="(point, index) in orderedPoints" :key="point.id" class="route-points__item">
              <span class="route-points__num">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="route-points__title">{{ point.title || 'Новая точка' }}</span>
            </li>
          </ol>

          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Расстояние</span>
              <span class="summary-row__value">{{ formatNumber(distance) }} км</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.point-input {
  position: relative;
}

.point-input .input {
  padding-right: 42px;
}

.point-input__remove {
  position: absolute;
  top: 50%;
  right: 4px;
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 6px;
  color: var(--text-faint);
  transform: translateY(-50%);
  transition: background 0.16s ease, color 0.16s ease;
}

.point-input__remove:hover {
  background: var(--danger-soft);
  color: var(--danger);
}

.add-point {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 6px;
  justify-self: start;
  padding: 2px 0;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 500;
  border-bottom: 1px dashed rgba(19, 59, 50, 0.35);
}

.add-point:hover {
  border-bottom-color: var(--ink);
}

.route-chart {
  height: 156px;
  margin-top: 14px;
}

.route-points {
  margin-top: 14px;
}

.route-points__item {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 0;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
  font-size: 12.5px;
}

.route-points__num {
  color: var(--text-muted);
  font-size: 10px;
  letter-spacing: 0.08em;
}

.route-points__title {
  min-width: 0;
  color: var(--ink);
}

@media (max-width: 720px) {
  .route-chart {
    height: 170px;
  }
}
</style>
