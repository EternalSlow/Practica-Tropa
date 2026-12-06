<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { formatMoney } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import TripHeroCard from '@/components/dashboard/TripHeroCard.vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import PlanPreviewCard from '@/components/dashboard/PlanPreviewCard.vue'
import RequestsPreviewCard from '@/components/dashboard/RequestsPreviewCard.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip
const gearDone = store.gearDoneCount
const gearTotal = computed(() => state.gear.length)
const perPerson = store.perPersonShare
const pending = store.pendingApplications

const firstName = computed(() => state.user.name.split(' ')[0] || 'Анна')
const planTasks = computed(() => store.upcomingTasks.value.slice(0, 3))
const requestPreview = computed(() => pending.value.slice(0, 2))
const tripGearLink = computed(() => `/trips/${trip.value.id}/gear`)
const tripTeamLink = computed(() => `/trips/${trip.value.id}/participants`)
const tripBudgetLink = computed(() => `/trips/${trip.value.id}/budget`)
const tripPlanLink = computed(() => `/trips/${trip.value.id}/plan`)
</script>

<template>
  <section class="dash">
    <header class="dash__head">
      <div class="dash__intro">
        <p class="eyebrow">Экспедиционный путеводитель / 01</p>
        <h1 class="dash__title">Пора на тропу, {{ firstName }}!</h1>
        <p class="dash__subtitle">Маршрут, команда и подготовка к походу в одном месте.</p>
      </div>
      <RouterLink to="/trips/new" class="btn btn--primary dash__create">
        <AppIcon name="plus" :size="16" />
        <span>Создать поход</span>
      </RouterLink>
    </header>

    <TripHeroCard />

    <div class="dash__stats">
      <StatCard
        label="01 / Снаряжение"
        :value="`${gearDone} из ${gearTotal}`"
        caption="Пунктов собрано"
        :to="tripGearLink"
      />
      <StatCard
        label="02 / Команда"
        :value="`${trip.joined} из ${trip.capacity}`"
        caption="Мест занято"
        :to="tripTeamLink"
      />
      <StatCard
        label="03 / Бюджет"
        :value="formatMoney(perPerson)"
        caption="Взнос на участника"
        :to="tripBudgetLink"
      />
    </div>

    <div class="dash__grid">
      <PlanPreviewCard :tasks="planTasks" :plan-link="tripPlanLink" />
      <RequestsPreviewCard :applications="requestPreview" :team-link="tripTeamLink" />
    </div>
  </section>
</template>

<style scoped>
.dash__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 26px;
}

.dash__intro {
  min-width: 0;
}

.dash__title {
  margin-top: 10px;
  color: var(--ink);
  font-size: clamp(32px, 3.4vw, 46px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.04;
}

.dash__subtitle {
  margin-top: 9px;
  color: var(--text-muted);
  font-size: 13.5px;
}

.dash__create {
  flex: 0 0 auto;
  margin-bottom: 3px;
}

.dash__stats {
  display: grid;
  margin-top: 16px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.dash__grid {
  display: grid;
  margin-top: 18px;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr);
  gap: 18px;
}

@media (max-width: 760px) {
  .dash__head {
    flex-direction: column;
    align-items: stretch;
    gap: 18px;
    margin-bottom: 22px;
  }

  .dash__title {
    font-size: 32px;
  }

  .dash__subtitle {
    font-size: 13px;
  }

  .dash__create {
    width: 100%;
    min-height: 46px;
    margin-bottom: 0;
  }

  .dash__stats {
    margin-top: 14px;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .dash__grid {
    margin-top: 14px;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
}
</style>
