import { ref, computed } from 'vue'
import type { Card, Difficulty, RoundResult } from '@/types/game'
import { getCardsByDifficultyAndCategory, getCardsByDifficulty, shuffleCards } from '@/data/cards'

export function useGame() {
  const difficulty = ref<Difficulty | null>(null)
  const categoryId = ref<string | null>(null)
  const deck = ref<Card[]>([])
  const currentIndex = ref(0)
  const results = ref<RoundResult[]>([])
  const isFinished = ref(false)

  const currentCard = computed<Card | null>(() => deck.value[currentIndex.value] ?? null)
  const score = computed(() => results.value.filter(r => r.result === 'correct').length)
  const correctCards = computed(() => results.value.filter(r => r.result === 'correct').map(r => r.card))
  const skippedCards = computed(() => results.value.filter(r => r.result === 'skipped').map(r => r.card))
  const accuracy = computed(() => {
    if (results.value.length === 0) return 0
    return Math.round((score.value / results.value.length) * 100)
  })
  const hasMoreCards = computed(() => currentIndex.value < deck.value.length)

  function setup(diff: Difficulty, catId: string) {
    difficulty.value = diff
    categoryId.value = catId

    let pool: Card[]
    if (catId === 'mixed') {
      pool = getCardsByDifficulty(diff)
    } else {
      pool = getCardsByDifficultyAndCategory(diff, catId)
      // if category has fewer than 5 cards, pad with other cards of same difficulty
      if (pool.length < 5) {
        const extras = getCardsByDifficulty(diff).filter(c => c.category !== catId)
        pool = [...pool, ...extras]
      }
    }

    deck.value = shuffleCards(pool)
    currentIndex.value = 0
    results.value = []
    isFinished.value = false
  }

  function markCorrect() {
    if (!currentCard.value || isFinished.value) return
    results.value.push({ card: currentCard.value, result: 'correct' })
    advance()
  }

  function markSkipped() {
    if (!currentCard.value || isFinished.value) return
    results.value.push({ card: currentCard.value, result: 'skipped' })
    advance()
  }

  function advance() {
    currentIndex.value++
    if (currentIndex.value >= deck.value.length) {
      isFinished.value = true
    }
  }

  function finish() {
    isFinished.value = true
  }

  function reset() {
    deck.value = []
    currentIndex.value = 0
    results.value = []
    isFinished.value = false
  }

  return {
    difficulty,
    categoryId,
    deck,
    currentCard,
    currentIndex,
    results,
    isFinished,
    score,
    correctCards,
    skippedCards,
    accuracy,
    hasMoreCards,
    setup,
    markCorrect,
    markSkipped,
    finish,
    reset
  }
}
