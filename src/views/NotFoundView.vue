<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <div class="not-found__card">
      <p class="eyebrow">Ошибка / 404</p>
      <h1 class="page-title">Тропа не найдена</h1>
      <p class="not-found__text">
        Такой страницы нет или маршрут был удалён. Вернитесь к своим походам или найдите новый.
      </p>
      <div class="not-found__actions">
        <RouterLink to="/" class="btn btn--primary">На главную</RouterLink>
        <RouterLink to="/trips" class="btn btn--outline">Найти поход</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  max-width: 640px;
  min-height: calc(100vh - var(--header-h));
  place-items: center;
  padding: 48px var(--page-x);
  margin: 0 auto;
}

.not-found__card {
  width: 100%;
  padding: 36px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.not-found__card .page-title {
  margin-top: 12px;
}

.not-found__text {
  margin-top: 12px;
  color: var(--text-muted);
  font-size: 13.5px;
  line-height: 1.6;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

@media (max-width: 640px) {
  .not-found {
    align-items: start;
    padding: 32px 16px;
  }

  .not-found__card {
    padding: 24px 20px;
  }

  .not-found__actions .btn {
    flex: 1;
  }
}
</style>
