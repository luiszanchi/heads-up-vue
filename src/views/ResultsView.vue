<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ScoreSummary from '@/components/ScoreSummary.vue'
import { useGameSession } from '@/composables/useGameSession'
import { useStorage } from '@/composables/useStorage'

const router = useRouter()
const { session, clear } = useGameSession()
const { load } = useStorage()

const isBestScore = ref(false)

onMounted(() => {
  if (!session.difficulty) {
    router.replace({ name: 'home' })
    return
  }
  const stored = load()
  isBestScore.value = session.score > 0 && session.score >= stored.bestScore
})

const correctCards = computed(() => session.results.filter(r => r.result === 'correct').map(r => r.card))
const skippedCards = computed(() => session.results.filter(r => r.result === 'skipped').map(r => r.card))
const accuracy = computed(() => {
  if (session.results.length === 0) return 0
  return Math.round((correctCards.value.length / session.results.length) * 100)
})

function playAgain() {
  router.push({ name: 'game' })
}

function goHome() {
  clear()
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="view results-view">
    <header class="results-view__header">
      <h1 class="results-view__title">Round Over! 🎉</h1>
      <p class="results-view__sub">Great effort — here's how you did</p>
    </header>

    <main class="results-view__main container">
      <ScoreSummary
        :score="session.score"
        :total="session.totalCards"
        :accuracy="accuracy"
        :correct-cards="correctCards"
        :skipped-cards="skippedCards"
        :is-best-score="isBestScore"
        @play-again="playAgain"
        @go-home="goHome"
      />
    </main>
  </div>
</template>

<style scoped>
.results-view {
  background: radial-gradient(ellipse at top left, #1a2a1e 0%, var(--bg-primary) 60%);
}

.results-view__header {
  text-align: center;
  padding: 2rem 1rem 1rem;
}

.results-view__title {
  font-size: clamp(1.8rem, 6vw, 2.5rem);
  font-weight: 900;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.results-view__sub {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-top: 0.3rem;
}

.results-view__main {
  flex: 1;
  overflow-y: auto;
  padding-top: 0.5rem;
  padding-bottom: 2rem;
}
</style>
