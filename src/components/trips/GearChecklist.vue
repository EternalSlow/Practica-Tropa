<script setup>
import { computed } from 'vue'
import BaseCheckbox from '@/components/ui/BaseCheckbox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
})

const emit = defineEmits(['toggle', 'remove'])

const categoryOrder = ['Личное', 'Групповое', 'Общественное']

const groups = computed(() =>
  categoryOrder
    .map((category) => ({
      category,
      items: props.items.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length),
)
</script>

<template>
  <div class="gear">
    <div v-if="!items.length" class="empty">
      <span class="empty__icon">
        <AppIcon name="backpack" :size="22" />
      </span>
      <p class="empty__title">Список пока пуст</p>
      <p class="empty__text">Добавьте личное и групповое снаряжение, чтобы ничего не забыть.</p>
    </div>

    <section v-for="group in groups" v-else :key="group.category" class="gear__group">
      <div class="gear__head">
        <span class="eyebrow">{{ group.category }}</span>
        <span class="gear__count">{{ group.items.filter((item) => item.done).length }} / {{ group.items.length }}</span>
      </div>
      <ul class="gear__list">
        <li
          v-for="item in group.items"
          :key="item.id"
          class="gear__row"
          :class="{ 'gear__row--done': item.done }"
        >
          <BaseCheckbox
            :model-value="item.done"
            :label="item.title"
            @update:model-value="emit('toggle', item.id)"
          />
          <span class="gear__owner">{{ item.owner }}</span>
          <span class="gear__qty">× {{ item.quantity }}</span>
          <button
            type="button"
            class="gear__remove"
            :aria-label="`Удалить позицию ${item.title}`"
            @click="emit('remove', item.id)"
          >
            <AppIcon name="trash" :size="15" />
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.gear {
  display: grid;
  gap: 22px;
}

.gear__group {
  display: grid;
  gap: 4px;
}

.gear__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
}

.gear__count {
  color: var(--text-muted);
  font-size: 11px;
}

.gear__list {
  display: grid;
}

.gear__row {
  display: grid;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
  grid-template-columns: minmax(0, 1fr) auto auto 30px;
  gap: 12px;
}

.gear__row:last-child {
  border-bottom: 0;
}

.gear__row--done :deep(.check__text) {
  color: var(--text-muted);
  text-decoration: line-through;
  text-decoration-color: rgba(19, 59, 50, 0.3);
}

.gear__owner {
  max-width: 156px;
  overflow: hidden;
  color: var(--text-muted);
  font-size: 11.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gear__qty {
  color: var(--text-faint);
  font-size: 11.5px;
  white-space: nowrap;
}

.gear__remove {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 6px;
  color: var(--text-faint);
  opacity: 0;
  transition: opacity 0.16s ease, color 0.16s ease, background 0.16s ease;
}

.gear__row:hover .gear__remove,
.gear__remove:focus-visible {
  opacity: 1;
}

.gear__remove:hover {
  background: var(--danger-soft);
  color: var(--danger);
}

@media (max-width: 720px) {
  .gear__row {
    grid-template-columns: minmax(0, 1fr) auto 30px;
    gap: 8px;
  }

  .gear__owner {
    display: none;
  }

  .gear__remove {
    opacity: 1;
  }
}
</style>
