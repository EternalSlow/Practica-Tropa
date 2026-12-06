<script setup>
import { computed, reactive } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { gearCategories } from '@/data/mockData'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import GearChecklist from '@/components/trips/GearChecklist.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const store = useAppStore()
const state = store.state
const trip = store.primaryTrip
const gearDone = store.gearDoneCount
const gearTotal = computed(() => state.gear.length)

const form = reactive({
  title: '',
  category: 'Личное',
  quantity: 1,
  owner: 'Анна Воронцова',
})

const errors = reactive({ title: '' })

const ownerOptions = computed(() => ['Не назначен', ...state.members.map((member) => member.name)])

const previewItems = computed(() => [
  ...state.gear.filter((item) => item.done).slice(0, 2),
  ...state.gear.filter((item) => !item.done).slice(0, 1),
])

function shortOwner(name) {
  if (!name || name === 'Не назначен') return 'не назначен'
  return name.split(' ')[0]
}

function validate() {
  errors.title = ''
  if (!form.title.trim()) errors.title = 'Укажите предмет снаряжения'
  return !errors.title
}

function submit() {
  if (!validate()) return
  store.addGear({
    title: form.title.trim(),
    category: form.category,
    quantity: Number(form.quantity) || 1,
    owner: form.owner,
  })
  form.title = ''
  form.quantity = 1
  store.notify('Позиция добавлена в чек-лист')
}

function cancel() {
  form.title = ''
  form.quantity = 1
  errors.title = ''
}

function toggle(id) {
  store.toggleGear(id)
}

function remove(id) {
  store.removeGear(id)
  store.notify('Позиция удалена')
}
</script>

<template>
  <div>
    <PageHeader
      :kicker="`${trip.shortTitle} / Снаряжение`"
      title="Чек-лист снаряжения"
      description="Разделите личное и групповое снаряжение, чтобы ничего не забыть."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Новая позиция</h2>
          </div>

          <div class="form-grid">
            <FormField label="Предмет" :error="errors.title" for-id="gear-title">
              <input
                id="gear-title"
                v-model="form.title"
                class="input"
                type="text"
                placeholder="Например, фонарь налобный"
                @input="errors.title = ''"
              />
            </FormField>

            <FormField label="Категория" for-id="gear-category">
              <div class="select-wrap">
                <select id="gear-category" v-model="form.category" class="select">
                  <option v-for="category in gearCategories" :key="category" :value="category">
                    {{ category }}
                  </option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>

            <FormField label="Количество" for-id="gear-quantity">
              <input
                id="gear-quantity"
                v-model.number="form.quantity"
                class="input"
                type="number"
                min="1"
                inputmode="numeric"
              />
            </FormField>

            <FormField label="Ответственный" for-id="gear-owner">
              <div class="select-wrap">
                <select id="gear-owner" v-model="form.owner" class="select">
                  <option v-for="owner in ownerOptions" :key="owner" :value="owner">{{ owner }}</option>
                </select>
                <AppIcon class="select-icon" name="chevronDown" :size="15" />
              </div>
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Добавить в список</button>
            <button type="button" class="btn btn--outline" @click="cancel">Отмена</button>
          </div>
        </form>

        <section class="panel">
          <div class="panel__head">
            <div>
              <h2 class="panel__title">Снаряжение похода</h2>
              <p class="panel__subtitle">Личные вещи и общее снаряжение группы</p>
            </div>
            <span class="badge badge--mint">{{ gearDone }} из {{ gearTotal }} собрано</span>
          </div>
          <GearChecklist :items="state.gear" @toggle="toggle" @remove="remove" />
        </section>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard :title="`Чек-лист · ${gearDone} из ${gearTotal}`">
          <div class="gear-progress">
            <ProgressBar :value="gearDone" :max="gearTotal" label="Собрано снаряжения" />
          </div>

          <ul v-if="previewItems.length" class="gear-preview">
            <li
              v-for="item in previewItems"
              :key="item.id"
              class="gear-preview__item"
              :class="{ 'gear-preview__item--done': item.done }"
            >
              <span class="gear-preview__box">
                <AppIcon v-if="item.done" name="check" :size="11" :stroke-width="2.6" />
              </span>
              <span class="gear-preview__text">
                {{ item.title }} · {{ item.done ? shortOwner(item.owner) : 'не собрана' }}
              </span>
            </li>
          </ul>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.gear-progress {
  margin-top: 14px;
}

.gear-preview {
  display: grid;
  gap: 9px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
}

.gear-preview__item {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--text-muted);
  font-size: 11.5px;
}

.gear-preview__box {
  display: grid;
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.6);
  color: #fff;
}

.gear-preview__item--done .gear-preview__box {
  border-color: var(--ink);
  background: var(--ink);
}

.gear-preview__item--done {
  color: var(--ink);
}

.gear-preview__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
