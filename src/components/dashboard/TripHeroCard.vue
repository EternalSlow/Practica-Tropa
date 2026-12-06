<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { dayPlural, formatDateRange, formatNumber, memberPlural } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import ElevationChart from './ElevationChart.vue'

const store = useAppStore()
const trip = store.primaryTrip

const elevation = [26, 42, 34, 55, 48, 72, 64, 86, 80, 98]

const facts = computed(() => [
  `${formatNumber(trip.value.distance)} км`,
  `${trip.value.days} ${dayPlural(trip.value.days)}`,
  `${trip.value.joined} из ${trip.value.capacity} ${memberPlural(trip.value.capacity)}`,
])
</script>

<template>
  <article class="hero">
    <div class="hero__content">
      <span class="badge badge--lime">Путешествие похода</span>
      <h2 class="hero__title">{{ trip.title }}</h2>
      <p class="hero__meta">
        <span>{{ formatDateRange(trip.startDate, trip.endDate) }}</span>
        <span class="hero__separator">/</span>
        <span>{{ trip.region }}</span>
      </p>
      <p class="hero__facts">
        <template v-for="(fact, index) in facts" :key="fact">
          <span v-if="index > 0" class="hero__dot" aria-hidden="true">·</span>
          <span>{{ fact }}</span>
        </template>
      </p>
      <RouterLink :to="`/trips/${trip.id}/route`" class="hero__button">
        <span>Открыть поход</span>
        <AppIcon name="arrowUpRight" :size="14" />
      </RouterLink>
    </div>

    <div class="hero__chart">
      <ElevationChart :values="elevation" tone="dark" label="Высотный профиль маршрута к Софийским озёрам" />
    </div>
  </article>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  overflow: hidden;
  padding: 28px 30px;
  border-radius: 18px;
  background: radial-gradient(120% 150% at 100% 0%, #1c4c3e 0%, #123a30 52%, #0f332b 100%);
  color: #fff;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 26px;
}

.hero::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), transparent 42%);
  content: '';
  pointer-events: none;
}

.hero__content {
  position: relative;
  z-index: 2;
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
}

.hero__title {
  margin-top: 18px;
  color: #fcfdf7;
  font-size: clamp(24px, 2.4vw, 33px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.12;
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 14px;
  color: rgba(255, 255, 255, 0.68);
  font-size: 11.5px;
  letter-spacing: 0.01em;
}

.hero__separator {
  opacity: 0.45;
}

.hero__facts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 12.5px;
  font-weight: 500;
}

.hero__dot {
  color: var(--lime);
}

.hero__button {
  display: inline-flex;
  height: 38px;
  align-items: center;
  gap: 8px;
  padding: 0 15px;
  margin-top: 22px;
  border-radius: 8px;
  background: #fbfcf5;
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  transition: background 0.18s ease, transform 0.18s ease;
}

.hero__button:hover {
  background: var(--lime);
  transform: translateY(-1px);
}

.hero__chart {
  position: relative;
  z-index: 1;
  min-width: 0;
  height: 236px;
  align-self: center;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }

  .hero__chart {
    height: 190px;
  }
}

@media (max-width: 720px) {
  .hero {
    padding: 22px 20px;
    border-radius: 16px;
  }

  .hero__title {
    margin-top: 15px;
    font-size: 25px;
  }

  .hero__chart {
    height: 164px;
  }

  .hero__button {
    width: 100%;
    height: 44px;
    justify-content: center;
    margin-top: 20px;
  }
}
</style>
