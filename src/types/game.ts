export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Card {
  id: string
  title: string
  category: string
  difficulty: Difficulty
  hint: string
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
}

export type CardResult = 'correct' | 'skipped'

export interface RoundResult {
  card: Card
  result: CardResult
}

export interface GameState {
  difficulty: Difficulty | null
  categoryId: string | null
  score: number
  results: RoundResult[]
  isPlaying: boolean
  isPaused: boolean
  isFinished: boolean
}

export interface StoredData {
  bestScore: number
  lastDifficulty: Difficulty | null
  lastCategoryId: string | null
}
