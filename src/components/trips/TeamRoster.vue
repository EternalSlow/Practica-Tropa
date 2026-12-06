<script setup>
import { computed } from 'vue'
import { getInitials } from '@/utils/format'
import AppIcon from '@/components/ui/AppIcon.vue'

const props = defineProps({
  members: { type: Array, default: () => [] },
  applications: { type: Array, default: () => [] },
})

const emit = defineEmits(['accept', 'reject'])

const pending = computed(() => props.applications.filter((application) => application.status === 'pending'))
</script>

<template>
  <div class="roster">
    <section class="roster__group">
      <div class="roster__head">
        <span class="eyebrow">В группе</span>
        <span class="roster__count">{{ members.length }}</span>
      </div>
      <ul class="roster__list">
        <li v-for="member in members" :key="member.id" class="roster__row">
          <span class="avatar avatar--sm" :class="{ 'avatar--dark': member.role === 'Организатор' }">
            {{ getInitials(member.name) }}
          </span>
          <span class="roster__name">{{ member.name }}</span>
          <span class="roster__role">{{ member.role }}</span>
        </li>
      </ul>
    </section>

    <section v-if="pending.length" class="roster__group">
      <div class="roster__head">
        <span class="eyebrow">Заявки на рассмотрении</span>
        <span class="roster__count">{{ pending.length }}</span>
      </div>
      <ul class="roster__list">
        <li v-for="application in pending" :key="application.id" class="roster__row roster__row--pending">
          <span class="avatar avatar--sm avatar--mint">{{ getInitials(application.name) }}</span>
          <span class="roster__body">
            <span class="roster__name">{{ application.name }}</span>
            <span class="roster__hint">{{ application.experience }}</span>
          </span>
          <span v-if="application.mine" class="badge badge--mint">Ваша заявка</span>
          <span v-else class="roster__actions">
            <button type="button" class="btn btn--soft btn--sm" @click="emit('accept', application.id)">
              Принять
            </button>
            <button type="button" class="btn btn--ghost btn--sm" @click="emit('reject', application.id)">
              Отклонить
            </button>
          </span>
        </li>
      </ul>
    </section>

    <p v-if="!pending.length" class="roster__empty">
      <AppIcon name="check" :size="14" />
      Все заявки рассмотрены — команда собрана.
    </p>
  </div>
</template>

<style scoped>
.roster {
  display: grid;
  gap: 24px;
}

.roster__group {
  display: grid;
  gap: 4px;
}

.roster__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.roster__count {
  display: inline-flex;
  min-width: 22px;
  height: 20px;
  align-items: center;
  justify-content: center;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--mint);
  color: var(--ink);
  font-size: 10.5px;
  font-weight: 600;
}

.roster__list {
  display: grid;
}

.roster__row {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 0;
  border-bottom: 1px solid var(--line);
}

.roster__row:last-child {
  border-bottom: 0;
}

.roster__row--pending {
  flex-wrap: wrap;
}

.roster__name {
  color: var(--text);
  font-size: 13px;
}

.roster__role {
  margin-left: auto;
  color: var(--text-muted);
  font-size: 11.5px;
}

.roster__body {
  display: grid;
  min-width: 0;
  flex: 1 1 160px;
  gap: 1px;
}

.roster__hint {
  color: var(--text-muted);
  font-size: 11px;
}

.roster__actions {
  display: flex;
  flex: 0 0 auto;
  gap: 4px;
  margin-left: auto;
}

.roster__empty {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--text-muted);
  font-size: 12px;
}

@media (max-width: 560px) {
  .roster__role {
    font-size: 10.5px;
  }

  .roster__actions {
    width: 100%;
    padding-left: 39px;
  }

  .roster__actions .btn {
    flex: 1;
    min-height: 36px;
  }
}
</style>
