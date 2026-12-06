<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { formatMonthTitle, pluralize } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import TripCard from '@/components/trips/TripCard.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state

const query = ref('')
const region = ref('all')
const difficulty = ref('all')
const month = ref('all')
const sort = ref('soon')

const difficultyOptions = ['Низкая', 'Средняя', 'Высокая']

const publishedTrips = computed(() => state.trips.filter((trip) => trip.status === 'published'))

const regionOptions = computed(() => [...new Set(publishedTrips.value.map((trip) => trip.region))].sort())

const monthOptions = computed(() => {
  const map = new Map()
  publishedTrips.value.forEach((trip) => {
    const key = trip.startDate.slice(0, 7)
    if (map.has(key)) return
    const [year, monthNumber] = key.split('-').map(Number)
    map.set(key, formatMonthTitle(year, monthNumber - 1))
  })
  return [...map]
    .sort((first, second) => first[0].localeCompare(second[0]))
    .map(([value, label]) => ({ value, label }))
})

const hasFilters = computed(
  () => Boolean(query.value.trim()) || region.value !== 'all' || difficulty.value !== 'all' || month.value !== 'all',
)

const filteredTrips = computed(() => {
  const search = query.value.trim().toLowerCase()
  const result = publishedTrips.value.filter((trip) => {
    const haystack = `${trip.title} ${trip.region} ${trip.description}`.toLowerCase()
    if (search && !haystack.includes(search)) return false
    if (region.value !== 'all' && trip.region !== region.value) return false
    if (difficulty.value !== 'all' && trip.difficulty !== difficulty.value) return false
    if (month.value !== 'all' && !trip.startDate.startsWith(month.value)) return false
    return true
  })

  if (sort.value === 'price') return result.sort((first, second) => first.price - second.price)
  if (sort.value === 'distance') return result.sort((first, second) => second.distance - first.distance)
  return result.sort((first, second) => first.startDate.localeCompare(second.startDate))
})

const resultLabel = computed(
  () => `${filteredTrips.value.length} ${pluralize(filteredTrips.value.length, ['поход', 'похода', 'походов'])}`,
)

function resetFilters() {
  query.value = ''
  region.value = 'all'
  difficulty.value = 'all'
  month.value = 'all'
  sort.value = 'soon'
}
</script>

<template>
  <div class="catalog">
    <PageHeader
      kicker="Личный кабинет / Найти походы"
      title="Найти походы"
      description="Маршруты на любой уровень: от походов выходного дня до многодневных экспедиций."
    >
      <template #actions>
        <RouterLink to="/trips/new" class="btn btn--primary">
          <AppIcon name="plus" :size="16" />
          Создать поход
        </RouterLink>
      </template>
    </PageHeader>

    <section class="panel filters">
      <div class="filters__grid">
        <div class="filters__search">
          <AppIcon class="filters__search-icon" name="search" :size="17" />
          <input
            v-model="query"
            class="input filters__search-input"
            type="search"
            placeholder="Поиск по названию или региону"
            aria-label="Поиск походов"
          />
        </div>

        <div class="select-wrap">
          <select v-model="region" class="select" aria-label="Регион">
            <option value="all">Все регионы</option>
            <option v-for="option in regionOptions" :key="option" :value="option">{{ option }}</option>
          </select>
          <AppIcon class="select-icon" name="chevronDown" :size="15" />
        </div>

        <div class="select-wrap">
          <select v-model="difficulty" class="select" aria-label="Сложность">
            <option value="all">Любая сложность</option>
            <option v-for="option in difficultyOptions" :key="option" :value="option">{{ option }}</option>
          </select>
          <AppIcon class="select-icon" name="chevronDown" :size="15" />
        </div>

        <div class="select-wrap">
          <select v-model="month" class="select" aria-label="Месяц">
            <option value="all">Любой месяц</option>
            <option v-for="option in monthOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
          <AppIcon class="select-icon" name="chevronDown" :size="15" />
        </div>

        <button
          type="button"
          class="btn btn--outline filters__reset"
          :disabled="!hasFilters"
          @click="resetFilters"
        >
          Сбросить
        </button>
      </div>
    </section>

    <div class="catalog__head">
      <p class="catalog__count">
        <span class="catalog__count-label">Найдено</span>
        {{ resultLabel }}
      </p>
      <div class="select-wrap catalog__sort">
        <select v-model="sort" class="select select--sm" aria-label="Сортировка походов">
          <option value="soon">Ближайшие</option>
          <option value="price">Дешёвые</option>
          <option value="distance">Длинные</option>
        </select>
        <AppIcon class="select-icon" name="chevronDown" :size="14" />
      </div>
    </div>

    <div v-if="filteredTrips.length" class="catalog__grid">
      <TripCard v-for="trip in filteredTrips" :key="trip.id" :trip="trip" />
    </div>

    <div v-else class="panel">
      <div class="empty">
        <span class="empty__icon">
          <AppIcon name="search" :size="22" />
        </span>
        <p class="empty__title">Подходящих походов нет</p>
        <p class="empty__text">
          Попробуйте изменить регион, сложность или месяц — возможно, маршрут появится позже.
        </p>
        <button type="button" class="btn btn--outline btn--sm" @click="resetFilters">
          Сбросить фильтры
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.catalog {
  max-width: 1180px;
}

.filters {
  padding: 18px 20px;
}

.filters__grid {
  display: grid;
  align-items: center;
  grid-template-columns: minmax(240px, 1.6fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) auto;
  gap: 10px;
}

.filters__search {
  position: relative;
  min-width: 0;
}

.filters__search-icon {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 13px;
  color: var(--text-muted);
  transform: translateY(-50%);
}

.filters__search-input {
  padding-left: 39px;
}

.filters__reset {
  color: var(--text-muted);
}

.catalog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 2px 14px;
}

.catalog__count {
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
}

.catalog__count-label {
  color: var(--text-muted);
  font-weight: 400;
}

.catalog__sort {
  width: 190px;
}

.select--sm {
  height: 36px;
  font-size: 12px;
}

.catalog__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1320px) {
  .catalog__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1080px) {
  .filters__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .filters__search {
    grid-column: 1 / -1;
  }

  .filters__reset {
    justify-self: start;
  }
}

@media (max-width: 720px) {
  .catalog__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .filters {
    padding: 16px;
  }

  .filters__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .filters__search {
    grid-column: auto;
  }

  .filters__reset {
    width: 100%;
    min-height: 42px;
  }

  .catalog__head {
    padding-top: 18px;
  }

  .catalog__count {
    font-size: 12.5px;
  }

  .catalog__sort {
    width: 168px;
  }
}
</style>
