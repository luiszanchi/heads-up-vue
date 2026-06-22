<script setup lang="ts">
import type { Card } from '@/types/game'

defineProps<{
  score: number
  total: number
  accuracy: number
  correctCards: Card[]
  skippedCards: Card[]
  isBestScore: boolean
}>()

const emit = defineEmits<{
  playAgain: []
  goHome: []
}>()
</script>

<template>
  <div class="summary">
    <div v-if="isBestScore" class="summary__best">
      🏆 New Best Score!
    </div>

    <div class="summary__stats">
      <div class="summary__stat summary__stat--score">
        <span class="summary__stat-value">{{ score }}</span>
        <span class="summary__stat-label">Score</span>
      </div>
      <div class="summary__stat">
        <span class="summary__stat-value summary__stat-value--green">{{ correctCards.length }}</span>
        <span class="summary__stat-label">Correct</span>
      </div>
      <div class="summary__stat">
        <span class="summary__stat-value summary__stat-value--red">{{ skippedCards.length }}</span>
        <span class="summary__stat-label">Skipped</span>
      </div>
      <div class="summary__stat">
        <span class="summary__stat-value summary__stat-value--blue">{{ accuracy }}%</span>
        <span class="summary__stat-label">Accuracy</span>
      </div>
    </div>

    <div class="summary__lists">
      <div v-if="correctCards.length" class="summary__list">
        <h3 class="summary__list-title summary__list-title--correct">✓ Correct ({{ correctCards.length }})</h3>
        <ul>
          <li v-for="card in correctCards" :key="card.id" class="summary__list-item summary__list-item--correct">
            {{ card.title }}
          </li>
        </ul>
      </div>

      <div v-if="skippedCards.length" class="summary__list">
        <h3 class="summary__list-title summary__list-title--skip">✗ Skipped ({{ skippedCards.length }})</h3>
        <ul>
          <li v-for="card in skippedCards" :key="card.id" class="summary__list-item summary__list-item--skip">
            {{ card.title }}
          </li>
        </ul>
      </div>
    </div>

    <div class="summary__actions">
      <button class="summary__btn summary__btn--primary" @click="emit('playAgain')">
        🔄 Play Again
      </button>
      <button class="summary__btn summary__btn--ghost" @click="emit('goHome')">
        🏠 Home
      </button>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
}

.summary__best {
  text-align: center;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--accent-yellow);
  padding: 0.75rem 1.25rem;
  background: rgba(245,158,11,0.12);
  border: 1.5px solid rgba(245,158,11,0.3);
  border-radius: var(--radius-lg);
  letter-spacing: 0.02em;
}

.summary__stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.summary__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 1rem;
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255,255,255,0.06);
}

.summary__stat--score {
  grid-column: 1 / -1;
  padding: 1.25rem;
}

.summary__stat-value {
  font-size: 2.5rem;
  font-weight: 900;
  line-height: 1;
  color: var(--accent-blue);
  font-variant-numeric: tabular-nums;
}
.summary__stat--score .summary__stat-value { font-size: 3.5rem; }
.summary__stat-value--green { color: var(--accent-green); }
.summary__stat-value--red   { color: var(--accent-red); }
.summary__stat-value--blue  { color: var(--accent-cyan); }

.summary__stat-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.summary__lists {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.summary__list {
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.06);
}

.summary__list-title {
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.65rem 1rem;
}
.summary__list-title--correct {
  background: rgba(34,197,94,0.12);
  color: var(--accent-green);
}
.summary__list-title--skip {
  background: rgba(239,68,68,0.12);
  color: var(--accent-red);
}

.summary__list ul { list-style: none; }

.summary__list-item {
  font-size: 0.9rem;
  padding: 0.55rem 1rem;
  color: var(--text-primary);
  border-top: 1px solid rgba(255,255,255,0.04);
}
.summary__list-item--correct::before { content: '✓ '; color: var(--accent-green); }
.summary__list-item--skip::before    { content: '✗ '; color: var(--accent-red); }

.summary__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.summary__btn {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-full);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  border: none;
  font-family: inherit;
}
.summary__btn:active { transform: scale(0.97); }

.summary__btn--primary {
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  color: #fff;
  box-shadow: 0 4px 20px rgba(79,142,247,0.35);
}
.summary__btn--primary:hover { box-shadow: 0 6px 28px rgba(79,142,247,0.5); }

.summary__btn--ghost {
  background: var(--bg-surface);
  color: var(--text-secondary);
  border: 1px solid rgba(255,255,255,0.1);
}
.summary__btn--ghost:hover { color: var(--text-primary); background: var(--bg-card); }
</style>
