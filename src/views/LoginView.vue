<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { formatDate, isEmailValid } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import FormField from '@/components/ui/FormField.vue'

const store = useAppStore()
const state = store.state
const router = useRouter()

const form = reactive({
  email: 'anna@example.com',
  password: 'tropa2027',
})

const errors = reactive({
  email: '',
  password: '',
})

const passwordVisible = ref(false)
const forgotOpen = ref(false)
const forgotEmail = ref('anna@example.com')
const forgotError = ref('')
const forgotSent = ref(false)

const firstName = computed(() => state.user.name.split(' ')[0] || 'Анна')

function validate() {
  errors.email = ''
  errors.password = ''
  if (!isEmailValid(form.email)) errors.email = 'Проверьте адрес электронной почты'
  if (form.password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов'
  return !errors.email && !errors.password
}

async function submit() {
  if (!validate()) return
  store.signIn({ email: form.email.trim() })
  await router.push('/')
  store.notify(`С возвращением, ${firstName.value}!`)
}

function openForgot() {
  forgotSent.value = false
  forgotError.value = ''
  forgotOpen.value = true
}

function closeForgot() {
  forgotOpen.value = false
}

function submitForgot() {
  forgotError.value = ''
  if (!isEmailValid(forgotEmail.value)) {
    forgotError.value = 'Укажите корректный адрес электронной почты'
    return
  }
  forgotSent.value = true
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-page__inner">
      <div class="auth-page__main">
        <p class="eyebrow">Аккаунт</p>
        <h1 class="page-title auth-page__title">Войти</h1>
        <p class="page-description">Войдите, чтобы вернуться к своим походам и команде.</p>

        <form class="panel auth-panel" novalidate @submit.prevent="submit">
          <h2 class="auth-panel__title">Данные для входа</h2>
          <div class="form-grid">
            <FormField label="Почта" :error="errors.email" for-id="login-email">
              <input
                id="login-email"
                v-model="form.email"
                class="input"
                type="email"
                inputmode="email"
                autocomplete="email"
                placeholder="you@example.com"
                @input="errors.email = ''"
              />
            </FormField>

            <FormField label="Пароль" :error="errors.password" for-id="login-password">
              <div class="password-wrap">
                <input
                  id="login-password"
                  v-model="form.password"
                  class="input"
                  :type="passwordVisible ? 'text' : 'password'"
                  autocomplete="current-password"
                  placeholder="Введите пароль"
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

            <button type="button" class="link auth-forgot" @click="openForgot">Забыли пароль?</button>
          </div>

          <button type="submit" class="btn btn--primary auth-submit">Войти</button>
          <p class="auth-switch">
            Нет аккаунта?
            <RouterLink to="/register" class="link">Создать аккаунт</RouterLink>
          </p>
        </form>

        <p class="auth-demo">Демо-доступ: anna@example.com · tropa2027</p>
      </div>

      <aside class="auth-aside">
        <div class="auth-aside__card">
          <p class="eyebrow">Сводка</p>
          <h2 class="auth-aside__title">С возвращением</h2>
          <p class="auth-aside__text">
            {{ state.user.name }}<br />
            {{ state.user.email }}
          </p>
          <div class="summary__rows">
            <div class="summary-row">
              <span class="summary-row__label">Аккаунт создан</span>
              <span class="summary-row__value">{{ formatDate(state.user.memberSince) }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row__label">Последний вход</span>
              <span class="summary-row__value">{{ formatDate(state.user.lastLogin) }}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <BaseModal :open="forgotOpen" title="Восстановление доступа" @close="closeForgot">
      <p class="forgot-text">
        Укажите почту аккаунта — мы отправим ссылку для восстановления пароля.
      </p>
      <FormField label="Почта" :error="forgotError" for-id="forgot-email">
        <input
          id="forgot-email"
          v-model="forgotEmail"
          class="input"
          type="email"
          inputmode="email"
          autocomplete="email"
          @input="forgotError = ''"
        />
      </FormField>
      <p v-if="forgotSent" class="info-box info-box--lime forgot-success">
        <AppIcon class="info-box__icon" name="check" :size="15" />
        <span>Ссылка отправлена на {{ forgotEmail }}. Проверьте почту.</span>
      </p>
      <div class="forgot-actions">
        <button type="button" class="btn btn--outline" @click="closeForgot">Закрыть</button>
        <button
          type="button"
          class="btn btn--primary"
          :disabled="forgotSent"
          data-autofocus
          @click="submitForgot"
        >
          {{ forgotSent ? 'Ссылка отправлена' : 'Отправить ссылку' }}
        </button>
      </div>
    </BaseModal>
  </section>
</template>

<style scoped>
.auth-forgot {
  font-size: 12px;
  text-decoration: underline;
  text-decoration-color: rgba(19, 59, 50, 0.32);
  text-underline-offset: 3px;
}

.forgot-text {
  margin: 4px 0 18px;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.55;
}

.forgot-success {
  margin-top: 16px;
}

.forgot-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}

@media (max-width: 560px) {
  .forgot-actions {
    flex-direction: column-reverse;
  }

  .forgot-actions .btn {
    width: 100%;
    min-height: 46px;
  }
}
</style>
