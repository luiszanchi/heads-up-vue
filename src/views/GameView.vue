<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import GameCard from '@/components/GameCard.vue'
import TimerBar from '@/components/TimerBar.vue'
import AppButton from '@/components/AppButton.vue'
import { useGame } from '@/composables/useGame'
import { useTimer } from '@/composables/useTimer'
import { useSwipe } from '@/composables/useSwipe'
import { useGameSession } from '@/composables/useGameSession'
import { useStorage } from '@/composables/useStorage'
import type { Difficulty } from '@/types/game'
import { getCategoryById } from '@/data/categories'

const router = useRouter()
const { session, saveResults } = useGameSession()
const { updateBestScore, savePreferences } = useStorage()

const game = useGame()
const timer = useTimer(60)

const cardRef = ref<HTMLElement | null>(null)
const isPaused = ref(false)
const soundEnabled = ref(false)

const categoryName = ref('')

onMounted(() => {
  if (!session.difficulty || !session.categoryId) {
    router.replace({ name: 'home' })
    return
  }

  const cat = getCategoryById(session.categoryId)
  categoryName.value = cat?.name ?? session.categoryId

  game.setup(session.difficulty as Difficulty, session.categoryId)
  savePreferences(session.difficulty as Difficulty, session.categoryId)
  timer.start()
})

onUnmounted(() => {
  timer.stop()
})

// Watch timer expiry
watch(timer.isExpired, (expired) => {
  if (expired) endRound()
})

// Watch all cards done
watch(game.isFinished, (finished) => {
  if (finished) endRound()
})

function endRound() {
  timer.stop()
  saveResults(game.score.value, game.results.value, game.deck.value.length)
  updateBestScore(game.score.value)
  router.push({ name: 'results' })
}

function handleCorrect() {
  if (isPaused.value || timer.isExpired.value) return
  game.markCorrect()
}

function handleSkip() {
  if (isPaused.value || timer.isExpired.value) return
  game.markSkipped()
}

function togglePause() {
  if (timer.isExpired.value) return
  isPaused.value = !isPaused.value
  timer.toggle()
}

// Keyboard controls
function onKeyDown(e: KeyboardEvent) {
  if (e.key === ' ' || e.code === 'Space') {
    e.preventDefault()
    togglePause()
    return
  }
  if (isPaused.value) return
  if (e.key === 'ArrowRight' || e.key === 'Enter') {
    e.preventDefault()
    handleCorrect()
  } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
    e.preventDefault()
    handleSkip()
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))

// Swipe support
const { deltaX } = useSwipe(() => cardRef.value, {
  threshold: 60,
  onSwipeRight: handleCorrect,
  onSwipeLeft: handleSkip
})
</script>

<template>
  <div class="view game-view">
    <!-- Header -->
    <header class="game-view__header">
      <div class="game-view__meta">
        <span class="game-view__cat">{{ categoryName }}</span>
        <span class="game-view__progress">
          {{ game.currentIndex.value }}/{{ game.deck.value.length }}
        </span>
      </div>
      <TimerBar :progress="timer.progress.value" :seconds="timer.secondsLeft.value" />
    </header>

    <!-- Body: card + sidebar (side-by-side in landscape) -->
    <div class="game-view__body">
      <!-- Card area -->
      <main class="game-view__main" ref="cardRef">
        <Transition name="game-card-trans" mode="out-in">
          <GameCard
            v-if="game.currentCard.value && !game.isFinished.value"
            :key="game.currentCard.value.id"
            :card="game.currentCard.value"
            :delta-x="deltaX"
            :is-paused="isPaused"
          />
          <div v-else class="game-view__empty">
            <p>All cards played!</p>
            <p class="game-view__empty-sub">Wrapping up...</p>
          </div>
        </Transition>
      </main>

      <!-- Controls sidebar -->
      <aside class="game-view__sidebar">
        <div class="game-view__score">
          Score: <strong>{{ game.score.value }}</strong>
        </div>

        <div class="game-view__actions">
          <button
            class="game-view__action game-view__action--skip"
            @click="handleSkip"
            :disabled="isPaused"
            aria-label="Skip"
          >
            <span class="game-view__action-icon">✗</span>
            <span class="game-view__action-label">Skip</span>
            <span class="game-view__action-key">← / ⌫</span>
          </button>

          <button
            class="game-view__action game-view__action--pause"
            @click="togglePause"
            aria-label="Pause or resume"
          >
            <span class="game-view__action-icon">{{ isPaused ? '▶' : '⏸' }}</span>
            <span class="game-view__action-label">{{ isPaused ? 'Resume' : 'Pause' }}</span>
            <span class="game-view__action-key">Space</span>
          </button>

          <button
            class="game-view__action game-view__action--correct"
            @click="handleCorrect"
            :disabled="isPaused"
            aria-label="Correct"
          >
            <span class="game-view__action-icon">✓</span>
            <span class="game-view__action-label">Correct</span>
            <span class="game-view__action-key">→ / ↵</span>
          </button>
        </div>

        <!-- Sound toggle (placeholder) -->
        <button
          class="game-view__sound"
          @click="soundEnabled = !soundEnabled"
          :aria-label="soundEnabled ? 'Mute sound' : 'Enable sound'"
        >
          {{ soundEnabled ? '🔊' : '🔇' }}
        </button>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.game-view {
  background: radial-gradient(ellipse at center, #0f1a2e 0%, var(--bg-primary) 70%);
  gap: 0;
}

/* ── Header ──────────────────────────────────────────── */
.game-view__header {
  padding: 1rem 1.25rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  flex-shrink: 0;
}

.game-view__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.game-view__cat {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.game-view__progress {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* ── Body (card + sidebar) ───────────────────────────── */
.game-view__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.game-view__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1.25rem;
  touch-action: pan-y;
  min-height: 0;
}

.game-view__empty {
  text-align: center;
  color: var(--text-secondary);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.game-view__empty-sub { font-size: 0.9rem; color: var(--text-muted); }

/* ── Sidebar (score + actions + sound) ──────────────── */
.game-view__sidebar {
  padding: 0.75rem 1.25rem;
  padding-bottom: max(0.75rem, env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-top: 1px solid rgba(255,255,255,0.06);
  background: rgba(15,15,26,0.6);
  backdrop-filter: blur(8px);
  flex-shrink: 0;
}

.game-view__score {
  text-align: center;
  font-size: 0.85rem;
  color: var(--text-secondary);
}
.game-view__score strong { color: var(--accent-blue); }

.game-view__actions {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 0.5rem;
  align-items: stretch;
}

.game-view__action {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  padding: 0.9rem 0.5rem;
  border-radius: var(--radius-lg);
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: transform var(--transition-base), opacity var(--transition-base);
  min-height: 72px;
  -webkit-tap-highlight-color: transparent;
}
.game-view__action:disabled { opacity: 0.4; cursor: not-allowed; }
.game-view__action:active:not(:disabled) { transform: scale(0.94); }

.game-view__action--skip {
  background: rgba(239,68,68,0.15);
  border: 1.5px solid rgba(239,68,68,0.3);
  color: var(--accent-red);
}
.game-view__action--skip:hover:not(:disabled) { background: rgba(239,68,68,0.25); }

.game-view__action--pause {
  background: var(--bg-surface);
  border: 1.5px solid rgba(255,255,255,0.1);
  color: var(--text-secondary);
  padding: 0.9rem 0.75rem;
}
.game-view__action--pause:hover { color: var(--text-primary); }

.game-view__action--correct {
  background: rgba(34,197,94,0.15);
  border: 1.5px solid rgba(34,197,94,0.3);
  color: var(--accent-green);
}
.game-view__action--correct:hover:not(:disabled) { background: rgba(34,197,94,0.25); }

.game-view__action-icon  { font-size: 1.6rem; line-height: 1; }
.game-view__action-label { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
.game-view__action-key   { font-size: 0.65rem; color: var(--text-muted); display: none; }

@media (min-width: 640px) {
  .game-view__action-key { display: block; }
}

.game-view__sound {
  align-self: center;
  font-size: 1.1rem;
  background: none;
  border: none;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity var(--transition-base);
  padding: 0.25rem;
}
.game-view__sound:hover { opacity: 1; }

/* ── Landscape mobile ────────────────────────────────── */
@media (orientation: landscape) and (max-height: 500px) {
  .game-view__header {
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    padding: 0.4rem 1rem;
  }

  .game-view__meta {
    flex-shrink: 0;
    gap: 0.75rem;
    flex-direction: column;
    align-items: flex-start;
  }

  .game-view__cat,
  .game-view__progress { font-size: 0.75rem; }

  /* Timer bar fills remaining header width */
  .game-view__header :deep(.timer-bar) { flex: 1; }

  /* Body goes side-by-side */
  .game-view__body {
    flex-direction: row;
    overflow: hidden;
  }

  .game-view__main {
    flex: 1;
    padding: 0.5rem 0.75rem;
  }

  /* Sidebar becomes a right column */
  .game-view__sidebar {
    width: 180px;
    flex-shrink: 0;
    border-top: none;
    border-left: 1px solid rgba(255,255,255,0.06);
    padding: 0.6rem 0.75rem;
    padding-right: max(0.75rem, env(safe-area-inset-right));
    padding-bottom: max(0.6rem, env(safe-area-inset-bottom));
    justify-content: center;
    gap: 0.5rem;
    backdrop-filter: none;
    background: rgba(15,15,26,0.8);
  }

  .game-view__score { font-size: 0.78rem; }

  /* Buttons stack vertically in the sidebar */
  .game-view__actions {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr 1fr;
    gap: 0.35rem;
    flex: 1;
  }

  .game-view__action {
    min-height: 0;
    flex-direction: row;
    padding: 0.45rem 0.6rem;
    gap: 0.4rem;
    justify-content: flex-start;
  }

  .game-view__action-icon  { font-size: 1.1rem; }
  .game-view__action-label { font-size: 0.72rem; }

  .game-view__sound { font-size: 0.95rem; }
}

/* Card transition */
.game-card-trans-enter-active {
  animation: cardIn 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.game-card-trans-leave-active {
  animation: cardOut 200ms ease forwards;
}
@keyframes cardIn {
  from { opacity: 0; transform: scale(0.85) translateY(20px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes cardOut {
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.92); }
}
</style>
