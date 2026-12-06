<script setup>
import { reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { isEmailValid } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import FormField from '@/components/ui/FormField.vue'

const store = useAppStore()
const router = useRouter()

const form = reactive({
  name: 'Анна Воронцова',
  email: 'anna@example.com',
  password: '',
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
})

const passwordVisible = ref(false)

function validate() {
  errors.name = ''
  errors.email = ''
  errors.password = ''
  if (form.name.trim().length < 2) errors.name = 'Укажите имя — минимум 2 символа'
  if (!isEmailValid(form.email)) errors.email = 'Проверьте адрес электронной почты'
  if (form.password.length < 8) errors.password = 'Пароль должен содержать минимум 8 символов'
  return !errors.name && !errors.email && !errors.password
}

async function submit() {
  if (!validate()) return
  store.signIn({ name: form.name.trim(), email: form.email.trim() })
  await router.push('/')
  store.notify('Аккаунт создан. Добро пожаловать в Тропу!')
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-page__inner">
      <div class="auth-page__main">
        <p class="eyebrow">Аккаунт</p>
        <h1 class="page-title auth-page__title">Создать аккаунт</h1>
        <p class="page-description">
          Зарегистрируйтесь, чтобы планировать походы и присоединяться к группам.
        </p>

        <form class="panel auth-panel" novalidate @submit.prevent="submit">
          <h2 class="auth-panel__title">Данные аккаунта</h2>
          <div class="form-grid">
            <FormField label="Почта" :error="errors.email" for-id="register-email">
              <input
                id="register-email"
                v-model="form.email"
                class="input"
                type="email"
                inputmode="email"
                autocomplete="email"
                placeholder="you@example.com"
                @input="errors.email = ''"
              />
            </FormField>

            <FormField label="Имя" :error="errors.name" for-id="register-name">
              <input
                id="register-name"
                v-model="form.name"
                class="input"
                type="text"
                autocomplete="name"
                placeholder="Как к вам обращаться"
                @input="errors.name = ''"
              />
            </FormField>

            <FormField label="Пароль" :error="errors.password" for-id="register-password">
              <div class="password-wrap">
                <input
                  id="register-password"
                  v-model="form.password"
                  class="input"
                  :type="passwordVisible ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Минимум 8 символов"
                  @input="errors.password = ''"
                />
                <button
                  type="button"
                  class="password-toggle"
                  :aria-label="passwordVisible ? 'Скрыть пароль' : 'Показать пароль'"
                  @click="passwordVisible = !passwordVisible"
                >
                  <AppIcon :name="passwordVisible ? 'eyeOff' : 'eye'" :size="17" />
                </button>
              </div>
            </FormField>
          </div>

          <p class="auth-switch">
            Уже есть аккаунт?
            <RouterLink to="/login" class="link">Войти</RouterLink>
          </p>

          <button type="submit" class="btn btn--primary auth-submit">Зарегистрироваться</button>
        </form>
      </div>

      <aside class="auth-aside">
        <div class="auth-aside__card">
          <p class="eyebrow">Сводка</p>
          <h2 class="auth-aside__title">Ваши планы всегда под рукой</h2>
          <p class="auth-aside__text">
            Создавайте походы, собирайте команду и держите маршрут, снаряжение и бюджет в одном месте.
          </p>
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__value">Маршрут и высотный профиль</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__value">Заявки и роли в команде</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__value">Смета и чек-лист снаряжения</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>
