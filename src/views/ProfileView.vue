<script setup>
import { reactive } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { experienceOptions } from '@/data/mockData'
import PageHeader from '@/components/ui/PageHeader.vue'
import FormField from '@/components/ui/FormField.vue'
import SummaryCard from '@/components/ui/SummaryCard.vue'

const store = useAppStore()
const state = store.state

const form = reactive({
  name: state.user.name,
  city: state.user.city,
  experience: state.user.experience,
  about: state.user.about,
})

const errors = reactive({
  name: '',
  city: '',
})

function validate() {
  errors.name = ''
  errors.city = ''
  if (form.name.trim().length < 2) errors.name = 'Укажите имя — минимум 2 символа'
  if (!form.city.trim()) errors.city = 'Укажите город'
  return !errors.name && !errors.city
}

function submit() {
  if (!validate()) return
  store.updateProfile({
    name: form.name.trim(),
    city: form.city.trim(),
    experience: form.experience,
    about: form.about.trim(),
  })
  store.notify('Профиль сохранён')
}

function reset() {
  form.name = state.user.name
  form.city = state.user.city
  form.experience = state.user.experience
  form.about = state.user.about
  errors.name = ''
  errors.city = ''
  store.notify('Изменения отменены')
}
</script>

<template>
  <div>
    <PageHeader
      kicker="Личный кабинет / Профиль"
      title="Мой профиль"
      description="Расскажите о себе, чтобы организаторам было проще познакомиться с вами."
    />

    <div class="page-layout">
      <div class="page-layout__main">
        <form class="panel" novalidate @submit.prevent="submit">
          <div class="panel__head">
            <h2 class="panel__title">Личные данные</h2>
          </div>

          <div class="form-grid">
            <FormField label="Имя" :error="errors.name" for-id="profile-name">
              <input
                id="profile-name"
                v-model="form.name"
                class="input"
                type="text"
                autocomplete="name"
                @input="errors.name = ''"
              />
            </FormField>

            <FormField label="Город" :error="errors.city" for-id="profile-city">
              <input
                id="profile-city"
                v-model="form.city"
                class="input"
                type="text"
                autocomplete="address-level2"
                @input="errors.city = ''"
              />
            </FormField>

            <FormField label="Походный опыт" for-id="profile-experience">
              <div class="select-wrap">
                <select id="profile-experience" v-model="form.experience" class="select">
                  <option v-for="option in experienceOptions" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
              </div>
            </FormField>

            <FormField label="О себе" for-id="profile-about">
              <textarea
                id="profile-about"
                v-model="form.about"
                class="textarea"
                rows="4"
                placeholder="Что для вас важно в походах"
              />
            </FormField>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">Сохранить профиль</button>
            <button type="button" class="btn btn--outline" @click="reset">Отмена</button>
          </div>
        </form>
      </div>

      <aside class="page-layout__aside">
        <SummaryCard title="Видимость профиля">
          <p class="summary__lead">
            Имя и походный опыт видны организаторам при рассмотрении заявок. Почта не отображается в
            заявках.
          </p>

          <div class="visibility">
            <span class="visibility__label">Показывать профиль в заявках</span>
            <button
              type="button"
              class="switch"
              :class="{ 'switch--on': state.user.visible }"
              role="switch"
              :aria-checked="state.user.visible"
              aria-label="Показывать профиль в заявках"
              @click="store.toggleProfileVisibility()"
            >
              <span class="switch__knob" />
            </button>
          </div>

          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Город</span>
              <span class="summary-row__value">{{ state.user.city }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Опыт</span>
              <span class="summary-row__value">{{ state.user.experience }}</span>
            </div>
          </div>
        </SummaryCard>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.visibility {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 0;
  margin-top: 16px;
  border-top: 1px solid rgba(19, 59, 50, 0.11);
}

.visibility__label {
  color: var(--ink);
  font-size: 12.5px;
}

.switch {
  position: relative;
  width: 42px;
  height: 24px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: var(--line-strong);
  transition: background 0.18s ease;
}

.switch--on {
  background: var(--ink);
}

.switch__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.18s ease;
}

.switch--on .switch__knob {
  transform: translateX(18px);
}
</style>
