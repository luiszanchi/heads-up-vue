<script setup lang="ts">
import type { Category } from '@/types/game'

defineProps<{
  categories: Category[]
  modelValue: string | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="cat-grid" role="radiogroup" aria-label="Select category">
    <button
      v-for="cat in categories"
      :key="cat.id"
      class="cat-card"
      :class="{ 'cat-card--selected': modelValue === cat.id }"
      role="radio"
      :aria-checked="modelValue === cat.id"
      @click="emit('update:modelValue', cat.id)"
    >
      <span class="cat-card__icon">{{ cat.icon }}</span>
      <span class="cat-card__name">{{ cat.name }}</span>
      <span class="cat-card__desc">{{ cat.description }}</span>
      <span v-if="modelValue === cat.id" class="cat-card__check">✓</span>
    </button>
  </div>
</template>

<style scoped>
.cat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.75rem;
  width: 100%;
}

@media (orientation: landscape) and (max-height: 500px) {
  .cat-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 0.5rem;
  }

  .cat-card {
    padding: 0.7rem 0.5rem;
  }

  .cat-card__icon { font-size: 1.5rem; }
  .cat-card__name { font-size: 0.76rem; }
  .cat-card__desc { font-size: 0.66rem; }
}

.cat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 1.1rem 0.75rem;
  background: var(--bg-surface);
  border: 2px solid transparent;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: border-color var(--transition-base), background var(--transition-base), transform var(--transition-base);
  text-align: center;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}

.cat-card:hover {
  background: var(--bg-card);
  border-color: rgba(255,255,255,0.15);
}

.cat-card--selected {
  border-color: var(--accent-blue);
  background: rgba(79,142,247,0.1);
}

.cat-card:active { transform: scale(0.97); }

.cat-card__icon { font-size: 2rem; }

.cat-card__name {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
}

.cat-card__desc {
  font-size: 0.72rem;
  color: var(--text-muted);
  line-height: 1.3;
}

.cat-card__check {
  position: absolute;
  top: 0.5rem;
  right: 0.6rem;
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--accent-blue);
}
</style>
