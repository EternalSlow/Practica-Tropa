<script setup>
import { computed, reactive } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { expenseCategories } from '@/data/mockData'
import { formatMoney } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import ExpenseList from '@/components/trips/ExpenseList.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip
const total = store.expenseTotal
const perPerson = store.perPersonShare
const byCategory = store.expensesByCategory

const splitChoices = computed(() => [
  `Поровну на ${trip.value.capacity} участников`,
  'На организатора',
  'Не распределять',
])

const form = reactive({
  title: '',
  amount: '',
  category: 'Снаряжение',
  split: `Поровну на ${trip.value.capacity} участников`,
})

const errors = reactive({ title: '', amount: '' })

const topCategories = computed(() => byCategory.value.slice(0, 3))
const capacityLabel = computed(() => (trip.value.capacity === 1 ? 'участнике' : 'участниках'))

function validate() {
  errors.title = ''
  errors.amount = ''
  if (!form.title.trim()) errors.title = 'Укажите статью расходов'
  if (!form.amount || Number(form.amount) <= 0) errors.amount = 'Сумма должна быть больше нуля'
  return !errors.title && !errors.amount
}

function submit() {
  if (!validate()) return
  store.addExpense({
    title: form.title.trim(),
    amount: Number(form.amount),
    category: form.category,
    split: form.split,
  })
  form.title = ''
  form.amount = ''
  store.notify('Расход добавлен в смету')
}

function cancel() {
  form.title = ''
  form.amount = ''
  errors.title = ''
  errors.amount = ''
}

async function removeExpense(expense) {
  const confirmed = await store.askConfirmation({
    title: 'Удалить расход?',
    message: `«${expense.title}» на ${formatMoney(expense.amount)} исчезнет из сметы, сумма на участника пересчитается.`,
    confirmLabel: 'Удалить',
  })
  if (!confirmed) return
  store.removeExpense(expense.id)
  store.notify('Расход удалён')
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Бюджет`"
      title="Бюджет похода"
      description="Добавляйте расходы и проверяйте смету на участника."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Новый расход</h2>
          </div>

          <div class="form-grid">
            <FormField label="Статья расходов" :error="errors.title" for-id="expense-title">
              <input
                id="expense-title"
                v-model="form.title"
                class="input"
                type="text"
                placeholder="Например, аренда трансфера"
                @input="errors.title = ''"
              />
            </FormField>

            <FormField label="Сумма, ₽" :error="errors.amount" for-id="expense-amount">
              <input
                id="expense-amount"
                v-model="form.amount"
                class="input"
                type="number"
                min="0"
                inputmode="numeric"
                placeholder="1500"
                @input="errors.amount = ''"
              />
            </FormField>

            <FormField label="Категория" for-id="expense-category">
              <div class="select-wrap">
                <select id="expense-category" v-model="form.category" class="select">
                  <option v-for="category in expenseCategories" :key="category" :value="category">
                    {{ category }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Распределение" for-id="expense-split">
              <div class="select-wrap">
                <select id="expense-split" v-model="form.split" class="select">
                  <option v-for="option in splitChoices" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Добавить расход</button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>

        <section class="panel">
          <div class="panel__head">
            <div>
              <h2 class="panel__title">Расходы похода</h2>
              <p class="panel__subtitle">
                {{ state.expenses.length }} статьи · {{ formatMoney(total) }} всего
              </p>
            </div>
            <span class="badge badge--lime">{{ formatMoney(perPerson) }} на человека</span>
          </div>
          <ExpenseList :expenses="state.expenses" @remove="removeExpense" />
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="`Смета · ${formatMoney(total)}`">
          <div class="summary__rows">
            <div
              v-for="category in topCategories"
              :key="category.category"
              class="summary-row budget-row"
            >
              <span class="budget-row__label">{{ category.category }}</span>
              <span class="budget-row__value">{{ formatMoney(category.amount) }}</span>
            </div>
          </div>
          <p class="summary__lead budget-note">
            {{ formatMoney(perPerson) }} на человека при {{ trip.capacity }}
            {{ capacityLabel }}
          </p>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.budget-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.budget-row__label {
  color: var(--text-muted);
  font-size: 12px;
}

.budget-row__value {
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.budget-note {
  padding-top: 14px;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
}
</style>
