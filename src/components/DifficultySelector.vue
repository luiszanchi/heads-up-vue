<script setup lang="ts">
import type { Difficulty } from '@/types/game'

interface DiffOption {
  value: Difficulty
  label: string
  icon: string
  description: string
  color: string
}

defineProps<{
  modelValue: Difficulty | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Difficulty]
}>()

const options: DiffOption[] = [
  {
    value: 'easy',
    label: 'Easy',
    icon: '🌱',
    description: 'Well-known figures and events',
    color: 'var(--accent-green)'
  },
  {
    value: 'medium',
    label: 'Medium',
    icon: '🔥',
    description: 'Requires some history knowledge',
    color: 'var(--accent-yellow)'
  },
  {
    value: 'hard',
    label: 'Hard',
    icon: '💀',
    description: 'For serious history buffs',
    color: 'var(--accent-red)'
  }
]
</script>

<template>
  <div class="diff-selector" role="radiogroup" aria-label="Select difficulty">
    <button
      v-for="opt in options"
      :key="opt.value"
      class="diff-card"
      :class="{ 'diff-card--selected': modelValue === opt.value }"
      :style="{ '--opt-color': opt.color }"
      role="radio"
      :aria-checked="modelValue === opt.value"
      @click="emit('update:modelValue', opt.value)"
    >
      <span class="diff-card__icon">{{ opt.icon }}</span>
      <div class="diff-card__text">
        <span class="diff-card__label">{{ opt.label }}</span>
        <span class="diff-card__desc">{{ opt.description }}</span>
      </div>
      <span v-if="modelValue === opt.value" class="diff-card__check">✓</span>
    </button>
  </div>
</template>

<style scoped>
.diff-selector {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
}

.diff-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--bg-surface);
  border: 2px solid transparent;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: border-color var(--transition-base), background var(--transition-base), transform var(--transition-base);
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}

.diff-card:hover {
  background: var(--bg-card);
  border-color: rgba(255,255,255,0.12);
}

.diff-card--selected {
  border-color: var(--opt-color);
  background: color-mix(in srgb, var(--opt-color) 12%, var(--bg-surface));
}

.diff-card:active { transform: scale(0.98); }

.diff-card__icon { font-size: 1.75rem; flex-shrink: 0; }

.diff-card__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.diff-card__label {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
}

.diff-card__desc {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.diff-card__check {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--opt-color);
  flex-shrink: 0;
}
</style>
