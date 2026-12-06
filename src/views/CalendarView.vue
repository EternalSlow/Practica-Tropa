<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { buildMonthGrid, monthTitle, siblingMonth, tripCoversDate, tripDaysInMonth } from '@/utils/calendar'
import { formatDate, formatDateRange, formatNumber, toIsoDate, WEEKDAYS_SHORT } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const primaryTrip = store.primaryTrip

const year = ref(2027)
const month = ref(8)
const selectedDate = ref('2027-09-12')

const cells = computed(() => buildMonthGrid(year.value, month.value))
const publishedTrips = computed(() => state.trips.filter((trip) => trip.status === 'published'))
const monthTrips = computed(() =>
  publishedTrips.value.filter((trip) => tripDaysInMonth(trip, year.value, month.value) > 0),
)
const selectedEvents = computed(() =>
  publishedTrips.value.filter((trip) => tripCoversDate(trip, selectedDate.value)),
)

const monthLabel = computed(() => monthTitle(year.value, month.value))
const dayLabel = computed(() => formatDate(selectedDate.value))

const stats = computed(() => {
  const days = monthTrips.value.reduce(
    (total, trip) => total + tripDaysInMonth(trip, year.value, month.value),
    0,
  )
  const distance = monthTrips.value.reduce((total, trip) => total + trip.distance, 0)
  return { trips: monthTrips.value.length, days, distance }
})

function eventsForDate(iso) {
  return publishedTrips.value.filter((trip) => tripCoversDate(trip, iso))
}

function shiftMonth(delta) {
  const next = siblingMonth(year.value, month.value, delta)
  year.value = next.year
  month.value = next.month
  selectedDate.value = toIsoDate(new Date(next.year, next.month, 1))
}

function focusPrimaryTrip() {
  year.value = 2027
  month.value = 8
  selectedDate.value = primaryTrip.value.startDate
}

function focusTrip(trip) {
  const [tripYear, tripMonth] = trip.startDate.split('-').map(Number)
  year.value = tripYear
  month.value = tripMonth - 1
  selectedDate.value = trip.startDate
}

function eventLink(trip) {
  return trip.id === primaryTrip.value.id ? `/trips/${trip.id}/route` : `/trips/${trip.id}/apply`
}

function eventAction(trip) {
  return trip.id === primaryTrip.value.id ? 'Открыть' : 'Подать заявку'
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Календарь"
      title="Календарь"
      description="Все походы на одном экране: планируйте даты и не пересекайтесь с командой."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <section class="panel calendar">
          <div class="calendar__head">
            <div>
              <p class="eyebrow">Месяц</p>
              <h2 class="calendar__title">{{ monthLabel }}</h2>
            </div>
            <div class="calendar__nav">
              <button type="button" class="calendar__nav-btn" aria-label="Предыдущий месяц" @click="shiftMonth(-1)">
                <AppIcon name="chevronLeft" :size="16" />
              </button>
              <button type="button" class="btn btn--soft btn--sm" @click="focusPrimaryTrip">
                К походу
              </button>
              <button type="button" class="calendar__nav-btn" aria-label="Следующий месяц" @click="shiftMonth(1)">
                <AppIcon name="chevronRight" :size="16" />
              </button>
            </div>
          </div>

          <div class="calendar__weekdays" aria-hidden="true">
            <span v-for="weekday in WEEKDAYS_SHORT" :key="weekday">{{ weekday }}</span>
          </div>

          <div class="calendar__grid">
            <button
              v-for="cell in cells"
              :key="cell.iso"
              type="button"
              class="calendar__cell"
              :class="{
                'calendar__cell--muted': !cell.inMonth,
                'calendar__cell--weekend': cell.isWeekend,
                'calendar__cell--selected': selectedDate === cell.iso,
                'calendar__cell--busy': eventsForDate(cell.iso).length,
              }"
              :aria-label="`${formatDate(cell.iso)}, походов: ${eventsForDate(cell.iso).length}`"
              :aria-pressed="selectedDate === cell.iso"
              @click="selectedDate = cell.iso"
            >
              <span class="calendar__day">{{ cell.day }}</span>
              <span v-if="eventsForDate(cell.iso).length" class="calendar__dots">
                <span
                  v-for="trip in eventsForDate(cell.iso).slice(0, 3)"
                  :key="trip.id"
                  class="calendar__dot"
                  :style="{ background: trip.accent }"
                />
              </span>
            </button>
          </div>
        </section>

        <section class="panel day">
          <div class="day__head">
            <div>
              <p class="eyebrow">Выбранный день</p>
              <h2 class="day__title">{{ dayLabel }}</h2>
            </div>
            <span class="badge badge--mint">{{ selectedEvents.length }} в этот день</span>
          </div>

          <ul v-if="selectedEvents.length" class="day__list">
            <li v-for="trip in selectedEvents" :key="trip.id" class="day__item">
              <span class="day__bar" :style="{ background: trip.accent }" />
              <span class="day__body">
                <span class="day__name">{{ trip.title }}</span>
                <span class="day__meta">
                  {{ formatDateRange(trip.startDate, trip.endDate) }} ·
                  {{ formatNumber(trip.distance) }} км · {{ trip.difficulty.toLowerCase() }} сложность
                </span>
              </span>
              <RouterLink :to="eventLink(trip)" class="btn btn--outline btn--sm">
                {{ eventAction(trip) }}
              </RouterLink>
            </li>
          </ul>

          <div v-else class="day__empty">
            <span class="empty__icon">
              <AppIcon name="calendar" :size="22" />
            </span>
            <p class="empty__title">На этот день походов нет</p>
            <p class="empty__text">Выберите другой день или найдите новый маршрут в каталоге.</p>
            <RouterLink to="/trips" class="btn btn--soft btn--sm">Найти поход</RouterLink>
          </div>
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="monthLabel">
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Походов</span>
              <span class="summary-row__value">{{ stats.trips }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Дней в походах</span>
              <span class="summary-row__value">{{ stats.days }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Суммарно</span>
              <span class="summary-row__value">{{ formatNumber(stats.distance) }} км</span>
            </div>
          </div>

          <div v-if="monthTrips.length" class="legend">
            <p class="eyebrow">Походы месяца</p>
            <button
              v-for="trip in monthTrips"
              :key="trip.id"
              type="button"
              class="legend__item"
              @click="focusTrip(trip)"
            >
              <span class="legend__dot" :style="{ background: trip.accent }" />
              <span class="legend__text">
                <span class="legend__name">{{ trip.shortTitle }}</span>
                <span class="legend__dates">{{ formatDateRange(trip.startDate, trip.endDate) }}</span>
              </span>
              <AppIcon name="chevronRight" :size="14" />
            </button>
          </div>
          <p v-else class="summary__lead">В этом месяце походов нет. Выберите другой месяц.</p>

          <template #footer>
            <RouterLink to="/trips" class="btn btn--outline btn--block btn--sm">
              Найти походы
            </RouterLink>
          </template>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.calendar {
  padding-bottom: 22px;
}

.calendar__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.calendar__title {
  margin-top: 6px;
  color: var(--ink);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.calendar__nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.calendar__nav-btn {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--ink);
  transition: background 0.16s ease, border-color 0.16s ease;
}

.calendar__nav-btn:hover {
  border-color: var(--ink);
  background: var(--mint);
}

.calendar__weekdays,
.calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}

.calendar__weekdays {
  margin-bottom: 6px;
}

.calendar__weekdays span {
  padding: 4px 0;
  color: var(--text-faint);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
}

.calendar__cell {
  position: relative;
  display: flex;
  min-height: 64px;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 9px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: var(--surface-muted);
  color: var(--text);
  text-align: left;
  transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}

.calendar__cell:hover {
  border-color: var(--line-strong);
  background: var(--mint);
}

.calendar__cell--muted {
  background: transparent;
  color: var(--text-faint);
}

.calendar__cell--weekend {
  color: var(--text-muted);
}

.calendar__cell--busy {
  background: var(--mint);
}

.calendar__cell--selected {
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}

.calendar__cell--selected .calendar__dot {
  border-color: var(--ink);
}

.calendar__cell--selected:hover {
  background: var(--ink-soft);
}

.calendar__day {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
}

.calendar__dots {
  display: flex;
  gap: 3px;
}

.calendar__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.45);
}

.day__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.day__title {
  margin-top: 6px;
  color: var(--ink);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.day__list {
  margin-top: 18px;
}

.day__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-top: 1px solid var(--line);
}

.day__bar {
  width: 3px;
  height: 34px;
  flex: 0 0 auto;
  border-radius: 999px;
}

.day__body {
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 2px;
}

.day__name {
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 500;
}

.day__meta {
  color: var(--text-muted);
  font-size: 11px;
}

.day__empty {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 26px 16px 8px;
  text-align: center;
}

.day__empty .empty__icon {
  margin-bottom: 4px;
}

.legend {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
}

.legend__item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 9px;
  padding: 8px 0;
  text-align: left;
}

.legend__dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
}

.legend__text {
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 1px;
}

.legend__name {
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
}

.legend__dates {
  color: var(--text-muted);
  font-size: 10.5px;
}

.legend__item:hover .legend__name {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.legend .eyebrow {
  margin-bottom: 4px;
}

@media (max-width: 720px) {
  .calendar__title {
    font-size: 19px;
  }

  .calendar__cell {
    min-height: 48px;
    padding: 6px;
    border-radius: 7px;
  }

  .calendar__day {
    font-size: 11.5px;
  }

  .calendar__dot {
    width: 4px;
    height: 4px;
  }

  .calendar__weekdays span {
    font-size: 9px;
  }

  .calendar__head {
    flex-wrap: wrap;
  }

  .calendar__nav .btn {
    padding: 0 10px;
  }

  .day__item {
    flex-wrap: wrap;
  }

  .day__item .btn {
    width: 100%;
    margin-left: 15px;
  }
}
</style>
