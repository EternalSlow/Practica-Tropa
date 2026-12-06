<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { dayPlural, formatDateRange, formatMoney, formatNumber, memberPlural } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import ElevationChart from '@/components/dashboard/ElevationChart.vue'
import TopoPattern from '@/components/dashboard/TopoPattern.vue'

const props = defineProps({
  trip: { type: Object, required: true },
})

const difficultyTone = computed(() => {
  if (props.trip.difficulty === 'Низкая') return 'badge--lime'
  if (props.trip.difficulty === 'Высокая') return 'badge--danger'
  return 'badge--mint'
})

const isFull = computed(() => props.trip.joined >= props.trip.capacity)

const elevation = computed(() =>
  Array.from({ length: 8 }, (_, index) => {
    const wave = Math.sin((index + 1) * 1.15 + props.trip.distance) * 14
    return Math.round(34 + wave + index * 6)
  }),
)
</script>

<template>
  <article class="trip-card">
    <div class="trip-card__visual">
      <TopoPattern :opacity="0.14" :density="6" />
      <div class="trip-card__visual-top">
        <span class="badge" :class="difficultyTone">{{ trip.difficulty }}</span>
        <span class="trip-card__region">{{ trip.region }}</span>
      </div>
      <div class="trip-card__chart">
        <ElevationChart :values="elevation" tone="dark" :label="`Высотный профиль ${trip.title}`" />
      </div>
    </div>

    <div class="trip-card__body">
      <h3 class="trip-card__title">{{ trip.title }}</h3>
      <p class="trip-card__dates">{{ formatDateRange(trip.startDate, trip.endDate) }}</p>

      <div class="trip-card__facts">
        <span class="trip-card__fact">
          <AppIcon name="route" :size="14" />
          {{ formatNumber(trip.distance) }} км
        </span>
        <span class="trip-card__fact">
          <AppIcon name="clock" :size="14" />
          {{ trip.days }} {{ dayPlural(trip.days) }}
        </span>
        <span class="trip-card__fact">
          <AppIcon name="users" :size="14" />
          {{ trip.joined }} из {{ trip.capacity }}
        </span>
      </div>

      <div class="trip-card__footer">
        <div class="trip-card__price">
          <span>{{ formatMoney(trip.price) }}</span>
          <span class="trip-card__price-hint">
            с участника · осталось {{ Math.max(0, trip.capacity - trip.joined) }}
            {{ memberPlural(Math.max(0, trip.capacity - trip.joined)) }}
          </span>
        </div>
        <RouterLink
          v-if="!isFull"
          :to="`/trips/${trip.id}/apply`"
          class="btn btn--primary btn--sm"
        >
          Подать заявку
        </RouterLink>
        <span v-else class="btn btn--soft btn--sm trip-card__full">Мест нет</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.trip-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.trip-card:hover {
  border-color: var(--mint-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.trip-card__visual {
  position: relative;
  height: 146px;
  padding: 14px 16px;
  overflow: hidden;
  background: linear-gradient(135deg, #1c4c3e, #102f28);
}

.trip-card__visual-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.trip-card__region {
  overflow: hidden;
  color: rgba(255, 255, 255, 0.6);
  font-size: 10.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trip-card__chart {
  position: absolute;
  inset: 44px 0 0;
  opacity: 0.94;
}

.trip-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px 18px 16px;
}

.trip-card__title {
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.trip-card__dates {
  margin-top: 5px;
  color: var(--text-muted);
  font-size: 11.5px;
}

.trip-card__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 15px;
}

.trip-card__fact {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--text-muted);
  font-size: 11.5px;
}

.trip-card__footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  margin-top: auto;
}

.trip-card__price {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.trip-card__price > span:first-child {
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.trip-card__price-hint {
  color: var(--text-faint);
  font-size: 10px;
}

.trip-card__full {
  cursor: default;
}

@media (max-width: 420px) {
  .trip-card__footer {
    align-items: stretch;
    flex-direction: column;
  }

  .trip-card__footer .btn {
    width: 100%;
  }
}
</style>
