<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Card } from '@/types/game'

const props = defineProps<{
  card: Card
  deltaX?: number
  isPaused?: boolean
}>()

const showHint = ref(false)
const isAnimating = ref(false)
const animClass = ref('')

const difficultyColors: Record<string, string> = {
  easy:   'var(--accent-green)',
  medium: 'var(--accent-yellow)',
  hard:   'var(--accent-red)'
}

const difficultyLabels: Record<string, string> = {
  easy:   'Easy',
  medium: 'Medium',
  hard:   'Hard'
}

watch(() => props.card.id, () => {
  showHint.value = false
  animClass.value = 'card--enter'
  isAnimating.value = true
  setTimeout(() => {
    animClass.value = ''
    isAnimating.value = false
  }, 350)
})

function toggleHint() {
  showHint.value = !showHint.value
}

const swipeOpacity = (delta: number) => {
  const abs = Math.abs(delta)
  return Math.min(abs / 80, 1)
}
</script>

<template>
  <div
    class="game-card"
    :class="[animClass, { 'game-card--paused': isPaused }]"
    :style="{
      transform: deltaX ? `translateX(${deltaX * 0.35}px) rotate(${deltaX * 0.04}deg)` : undefined
    }"
  >
    <!-- Swipe hint overlays -->
    <div
      v-if="deltaX && deltaX > 0"
      class="game-card__swipe-hint game-card__swipe-hint--correct"
      :style="{ opacity: swipeOpacity(deltaX) }"
    >
      ✓ Correct
    </div>
    <div
      v-if="deltaX && deltaX < 0"
      class="game-card__swipe-hint game-card__swipe-hint--skip"
      :style="{ opacity: swipeOpacity(deltaX) }"
    >
      Skip ✗
    </div>

    <!-- Pause overlay -->
    <div v-if="isPaused" class="game-card__pause-overlay">
      <span>⏸</span>
      <p>Paused</p>
    </div>

    <div class="game-card__meta">
      <span
        class="game-card__badge"
        :style="{ borderColor: difficultyColors[card.difficulty], color: difficultyColors[card.difficulty] }"
      >
        {{ difficultyLabels[card.difficulty] }}
      </span>
    </div>

    <div class="game-card__body">
      <h2 class="game-card__title">{{ card.title }}</h2>
    </div>

    <div class="game-card__footer">
      <button
        v-if="!isPaused"
        class="game-card__hint-btn"
        @click.stop="toggleHint"
        :aria-expanded="showHint"
        aria-label="Toggle hint"
      >
        {{ showHint ? 'Hide hint' : '💡 Show hint' }}
      </button>
      <Transition name="hint">
        <p v-if="showHint && !isPaused" class="game-card__hint">{{ card.hint }}</p>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.game-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-card);
  width: 100%;
  max-width: 420px;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  will-change: transform;
  transition: transform 80ms ease-out;
  overflow: hidden;
  user-select: none;
}

@media (orientation: landscape) and (max-height: 500px) {
  .game-card {
    min-height: 0;
    max-height: 100%;
    padding: 0.75rem 1rem;
  }

  .game-card__meta { margin-bottom: 0.4rem; }
  .game-card__body { padding: 0.25rem 0; }
  .game-card__title { font-size: clamp(1.2rem, 4vw, 1.7rem); }
  .game-card__footer { margin-top: 0.4rem; gap: 0.4rem; }
  .game-card__hint-btn { font-size: 0.78rem; padding: 0.3rem 0.75rem; }
  .game-card__hint { font-size: 0.78rem; padding: 0.5rem; }
}

.game-card--enter {
  animation: cardEnter var(--transition-card) forwards;
}

@keyframes cardEnter {
  from { opacity: 0; transform: scale(0.88) translateY(24px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}

.game-card--paused {
  filter: blur(3px);
}

.game-card__swipe-hint {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  font-weight: 800;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  pointer-events: none;
  z-index: 5;
  transition: opacity 80ms;
}
.game-card__swipe-hint--correct {
  right: 1.25rem;
  color: var(--accent-green);
  border: 2px solid var(--accent-green);
  background: rgba(34,197,94,0.15);
}
.game-card__swipe-hint--skip {
  left: 1.25rem;
  color: var(--accent-red);
  border: 2px solid var(--accent-red);
  background: rgba(239,68,68,0.15);
}

.game-card__pause-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: rgba(15,15,26,0.6);
  border-radius: var(--radius-xl);
  backdrop-filter: blur(2px);
}
.game-card__pause-overlay span { font-size: 3rem; }
.game-card__pause-overlay p {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.game-card__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.game-card__badge {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  border: 1.5px solid currentColor;
}

.game-card__body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 0;
}

.game-card__title {
  font-size: clamp(1.6rem, 5vw, 2.4rem);
  font-weight: 800;
  text-align: center;
  line-height: 1.2;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.game-card__footer {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.game-card__hint-btn {
  align-self: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  padding: 0.4rem 1rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.04);
  transition: background var(--transition-base), color var(--transition-base);
  cursor: pointer;
}
.game-card__hint-btn:hover {
  background: rgba(255,255,255,0.08);
  color: var(--text-primary);
}

.game-card__hint {
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.5;
  padding: 0.75rem;
  background: rgba(255,255,255,0.04);
  border-radius: var(--radius-md);
  border: 1px solid rgba(255,255,255,0.07);
}

.hint-enter-active, .hint-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.hint-enter-from, .hint-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
