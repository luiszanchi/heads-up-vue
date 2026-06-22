<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DifficultySelector from '@/components/DifficultySelector.vue'
import AppButton from '@/components/AppButton.vue'
import type { Difficulty } from '@/types/game'
import { useStorage } from '@/composables/useStorage'
import { useGameSession } from '@/composables/useGameSession'

const router = useRouter()
const { load } = useStorage()
const { setSelection } = useGameSession()

const selectedDifficulty = ref<Difficulty | null>(null)
const bestScore = ref(0)
const showOnboarding = ref(false)

onMounted(() => {
  const stored = load()
  bestScore.value = stored.bestScore
  if (stored.lastDifficulty) selectedDifficulty.value = stored.lastDifficulty
  // Show onboarding if first time
  showOnboarding.value = !stored.lastDifficulty && !stored.lastCategoryId
})

function proceed() {
  if (!selectedDifficulty.value) return
  setSelection(selectedDifficulty.value, '')
  router.push({ name: 'category' })
}

function dismissOnboarding() {
  showOnboarding.value = false
}
</script>

<template>
  <div class="view home">
    <!-- Onboarding overlay -->
    <Transition name="fade">
      <div v-if="showOnboarding" class="onboarding" role="dialog" aria-modal="true" aria-label="How to play">
        <div class="onboarding__box">
          <div class="onboarding__icon">🎯</div>
          <h2 class="onboarding__title">How to Play</h2>
          <ol class="onboarding__steps">
            <li>Choose a difficulty and category</li>
            <li>One player holds the phone up to their forehead</li>
            <li>Other players give hints — no saying the word!</li>
            <li>Swipe right or press Enter when you get it ✓</li>
            <li>Swipe left or press Backspace to skip ✗</li>
            <li>Score as many as you can before time runs out!</li>
          </ol>
          <AppButton size="lg" full-width @click="dismissOnboarding">Got it!</AppButton>
        </div>
      </div>
    </Transition>

    <main class="home__main container">
      <header class="home__header">
        <div class="home__logo">🎯</div>
        <h1 class="home__title">Heads Up!</h1>
        <p class="home__subtitle">The ultimate party guessing game</p>
        <div v-if="bestScore > 0" class="home__best">
          🏆 Best score: <strong>{{ bestScore }}</strong>
        </div>
      </header>

      <section class="home__section">
        <h2 class="home__section-title">Choose Difficulty</h2>
        <DifficultySelector v-model="selectedDifficulty" />
      </section>

      <footer class="home__footer">
        <AppButton
          size="lg"
          full-width
          :disabled="!selectedDifficulty"
          @click="proceed"
        >
          Pick a Category →
        </AppButton>
        <button class="home__how-btn" @click="showOnboarding = true">How to play?</button>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.home {
  background: radial-gradient(ellipse at top, #1a1a3e 0%, var(--bg-primary) 65%);
  justify-content: center;
  align-items: stretch;
}

.home__main {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-top: 3rem;
  padding-bottom: 2rem;
}

.home__header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.home__logo { font-size: 4rem; line-height: 1; margin-bottom: 0.25rem; }

.home__title {
  font-size: clamp(2.2rem, 8vw, 3.2rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, #fff 30%, var(--accent-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.home__subtitle {
  font-size: 1rem;
  color: var(--text-secondary);
}

.home__best {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: var(--accent-yellow);
  background: rgba(245,158,11,0.1);
  border: 1px solid rgba(245,158,11,0.25);
  border-radius: var(--radius-full);
  padding: 0.35rem 1rem;
}

.home__section-title {
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.home__footer {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
}

/* ── Landscape mobile ──────────────────────────────────────── */
@media (orientation: landscape) and (max-height: 500px) {
  .home {
    overflow-y: auto;
  }

  .home__main {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    gap: 1.5rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
    max-width: 860px;
  }

  /* Left column: branding + CTA */
  .home__header {
    flex: 0 0 220px;
    align-self: stretch;
    justify-content: center;
  }

  .home__logo { font-size: 2.2rem; }

  .home__title { font-size: 1.9rem; }

  .home__subtitle { font-size: 0.82rem; }

  /* Right column: difficulty cards + button */
  .home__section {
    flex: 1;
    min-width: 0;
  }

  .home__footer {
    flex: 0 0 160px;
    align-self: stretch;
    justify-content: center;
  }
}

.home__how-btn {
  font-size: 0.875rem;
  color: var(--text-muted);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color var(--transition-base);
}
.home__how-btn:hover { color: var(--text-secondary); }

/* Onboarding */
.onboarding {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(15,15,26,0.88);
  backdrop-filter: blur(8px);
}

.onboarding__box {
  background: var(--bg-secondary);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-xl);
  padding: 2rem;
  max-width: 420px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-shadow: var(--shadow-card);
}

.onboarding__icon { font-size: 3rem; text-align: center; }

.onboarding__title {
  font-size: 1.5rem;
  font-weight: 800;
  text-align: center;
  color: var(--text-primary);
}

.onboarding__steps {
  list-style: decimal;
  padding-left: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.5;
}

@media (orientation: landscape) and (max-height: 500px) {
  .onboarding {
    align-items: flex-start;
    padding: 0.75rem 1rem;
  }

  .onboarding__box {
    overflow-y: auto;
    max-height: calc(100dvh - 1.5rem);
    max-height: calc(100vh - 1.5rem);
    padding: 1.25rem;
    gap: 0.75rem;
  }

  .onboarding__icon { font-size: 1.8rem; }
  .onboarding__title { font-size: 1.1rem; }
  .onboarding__steps { font-size: 0.82rem; gap: 0.35rem; }
}
</style>
