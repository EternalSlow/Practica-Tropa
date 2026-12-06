<script setup>
import { computed, reactive, ref } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { taskStatuses } from '@/data/mockData'
import { formatShortDate } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import TaskList from '@/components/trips/TaskList.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip

const form = reactive({
  title: '',
  due: '2027-09-10',
  owner: state.user.name,
  status: 'Запланировано',
})

const errors = reactive({ title: '', due: '', owner: '' })
const filter = ref('open')

const tabs = [
  { value: 'open', label: 'Открытые' },
  { value: 'all', label: 'Все' },
  { value: 'done', label: 'Готовые' },
]

const ownerOptions = computed(() => [
  ...new Set([state.user.name, ...state.members.map((member) => member.name)]),
])

const openCount = computed(() => state.tasks.filter((task) => !task.done).length)
const doneCount = computed(() => state.tasks.filter((task) => task.done).length)

const filteredTasks = computed(() => {
  const tasks = state.tasks.slice().sort((first, second) => first.due.localeCompare(second.due))
  if (filter.value === 'open') return tasks.filter((task) => !task.done)
  if (filter.value === 'done') return tasks.filter((task) => task.done)
  return tasks
})

const nextTasks = computed(() => store.upcomingTasks.value.slice(0, 2))

function validate() {
  errors.title = ''
  errors.due = ''
  errors.owner = ''
  if (!form.title.trim()) errors.title = 'Опишите задачу'
  if (!form.due) errors.due = 'Укажите срок'
  if (!form.owner) errors.owner = 'Выберите ответственного'
  return !errors.title && !errors.due && !errors.owner
}

function submit() {
  if (!validate()) return
  store.addTask({
    title: form.title.trim(),
    due: form.due,
    owner: form.owner,
    status: form.status,
  })
  form.title = ''
  form.status = 'Запланировано'
  store.notify('Задача добавлена в план')
}

function cancel() {
  form.title = ''
  form.due = '2027-09-10'
  form.owner = state.user.name
  form.status = 'Запланировано'
  errors.title = ''
  errors.due = ''
  errors.owner = ''
}

function toggleTask(id) {
  store.toggleTask(id)
}

function removeTask(id) {
  store.removeTask(id)
  store.notify('Задача удалена')
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Подготовка`"
      title="План подготовки"
      description="Добавляйте задачи и назначайте ответственных до старта похода."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Новая задача</h2>
          </div>

          <div class="form-grid">
            <FormField label="Задача" :error="errors.title" for-id="task-title">
              <input
                id="task-title"
                v-model="form.title"
                class="input"
                type="text"
                placeholder="Например, проверить прогноз погоды"
                @input="errors.title = ''"
              />
            </FormField>

            <FormField label="Срок" :error="errors.due" for-id="task-due">
              <input
                id="task-due"
                v-model="form.due"
                class="input"
                type="date"
                @input="errors.due = ''"
              />
            </FormField>

            <FormField label="Ответственный" :error="errors.owner" for-id="task-owner">
              <div class="select-wrap">
                <select
                  id="task-owner"
                  v-model="form.owner"
                  class="select"
                  @change="errors.owner = ''"
                >
                  <option v-for="owner in ownerOptions" :key="owner" :value="owner">{{ owner }}</option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Статус" for-id="task-status">
              <div class="select-wrap">
                <select id="task-status" v-model="form.status" class="select">
                  <option v-for="status in taskStatuses" :key="status" :value="status">
                    {{ status }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Добавить задачу</button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>

        <section class="panel">
          <div class="panel__head">
            <div>
              <h2 class="panel__title">Задачи подготовки</h2>
              <p class="panel__subtitle">{{ openCount }} открыто · {{ doneCount }} готово</p>
            </div>
            <div class="tabs" role="tablist" aria-label="Фильтр задач">
              <button
                v-for="tab in tabs"
                :key="tab.value"
                type="button"
                class="tab"
                :class="{ 'tab--active': filter === tab.value }"
                role="tab"
                :aria-selected="filter === tab.value"
                @click="filter = tab.value"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <TaskList :tasks="filteredTasks" @toggle="toggleTask" @remove="removeTask" />
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard title="Ближайшие задачи">
          <div class="summary__rows">
            <div v-for="task in nextTasks" :key="task.id" class="summary-row plan-mini">
              <span class="plan-mini__date">{{ formatShortDate(task.due) }}</span>
              <span class="plan-mini__text">{{ task.title }}</span>
            </div>
            <div class="summary-row plan-mini">
              <span class="plan-mini__date plan-mini__date--lime">
                {{ formatShortDate(trip.startDate) }}
              </span>
              <span class="plan-mini__text">Старт похода · {{ trip.shortTitle }}</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.plan-mini {
  display: flex;
  align-items: baseline;
  gap: 9px;
}

.plan-mini__date {
  flex: 0 0 auto;
  padding: 2px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.55);
  color: var(--text-muted);
  font-size: 10px;
  font-weight: 500;
}

.plan-mini__date--lime {
  background: var(--lime);
  color: #2d3a12;
}

.plan-mini__text {
  min-width: 0;
  color: var(--ink);
  font-size: 12px;
  line-height: 1.4;
}
</style>
