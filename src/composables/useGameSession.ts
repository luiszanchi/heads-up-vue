/**
 * Singleton reactive session shared across views via module-level state.
 * Avoids Pinia while still letting GameView write and ResultsView read.
 */
import { reactive } from 'vue'
import type { Difficulty, RoundResult } from '@/types/game'

interface Session {
  difficulty: Difficulty | null
  categoryId: string | null
  score: number
  results: RoundResult[]
  totalCards: number
}

const session = reactive<Session>({
  difficulty: null,
  categoryId: null,
  score: 0,
  results: [],
  totalCards: 0
})

export function useGameSession() {
  function setSelection(difficulty: Difficulty, categoryId: string) {
    session.difficulty = difficulty
    session.categoryId = categoryId
  }

  function saveResults(score: number, results: RoundResult[], totalCards: number) {
    session.score = score
    session.results = results
    session.totalCards = totalCards
  }

  function clear() {
    session.difficulty = null
    session.categoryId = null
    session.score = 0
    session.results = []
    session.totalCards = 0
  }

  return { session, setSelection, saveResults, clear }
}
