import type { Category } from '@/types/game'

export const categories: Category[] = [
  {
    id: 'world-history',
    name: 'World History',
    icon: '🌍',
    description: 'Major events that shaped our world'
  },
  {
    id: 'ancient-civilizations',
    name: 'Ancient Civilizations',
    icon: '🏛️',
    description: 'Egypt, Rome, Greece and beyond'
  },
  {
    id: 'famous-leaders',
    name: 'Famous Leaders',
    icon: '👑',
    description: 'Kings, presidents, and revolutionaries'
  },
  {
    id: 'wars-revolutions',
    name: 'Wars & Revolutions',
    icon: '⚔️',
    description: 'Conflicts that changed the course of history'
  },
  {
    id: 'inventions-discoveries',
    name: 'Inventions & Discoveries',
    icon: '💡',
    description: 'Breakthroughs that transformed humanity'
  },
  {
    id: 'science-technology',
    name: 'Science & Technology',
    icon: '🔬',
    description: 'From the atom to the cosmos'
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: '🗺️',
    description: 'Countries, capitals, and landmarks'
  },
  {
    id: 'modern-world',
    name: 'Modern World',
    icon: '🌐',
    description: 'The big ideas shaping today\'s society'
  },
  {
    id: 'mixed',
    name: 'Mixed Bag',
    icon: '🎲',
    description: 'A surprise mix from all categories'
  }
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id)
}
