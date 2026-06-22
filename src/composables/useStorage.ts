import type { Difficulty, StoredData } from '@/types/game'

const STORAGE_KEY = 'heads-up-data'

const defaults: StoredData = {
  bestScore: 0,
  lastDifficulty: null,
  lastCategoryId: null
}

export function useStorage() {
  function load(): StoredData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return { ...defaults }
      return { ...defaults, ...JSON.parse(raw) }
    } catch {
      return { ...defaults }
    }
  }

  function save(data: Partial<StoredData>) {
    try {
      const current = load()
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...data }))
    } catch {
      // localStorage may be unavailable (private mode, storage full)
    }
  }

  function updateBestScore(score: number) {
    const current = load()
    if (score > current.bestScore) {
      save({ bestScore: score })
    }
  }

  function savePreferences(difficulty: Difficulty, categoryId: string) {
    save({ lastDifficulty: difficulty, lastCategoryId: categoryId })
  }

  return { load, save, updateBestScore, savePreferences }
}
