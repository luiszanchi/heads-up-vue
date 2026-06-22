<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CategorySelector from '@/components/CategorySelector.vue'
import AppButton from '@/components/AppButton.vue'
import { categories } from '@/data/categories'
import { useGameSession } from '@/composables/useGameSession'
import { useStorage } from '@/composables/useStorage'

const router = useRouter()
const { session, setSelection } = useGameSession()
const { load } = useStorage()

const selectedCategory = ref<string | null>(null)

onMounted(() => {
  if (!session.difficulty) {
    router.replace({ name: 'home' })
    return
  }
  const stored = load()
  if (stored.lastCategoryId) selectedCategory.value = stored.lastCategoryId
})

function startGame() {
  if (!selectedCategory.value || !session.difficulty) return
  setSelection(session.difficulty, selectedCategory.value)
  router.push({ name: 'game' })
}

function goBack() {
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="view cat-view">
    <header class="cat-view__header container">
      <button class="cat-view__back" @click="goBack" aria-label="Go back">← Back</button>
      <div class="cat-view__header-text">
        <h1 class="cat-view__title">Pick a Category</h1>
        <p v-if="session.difficulty" class="cat-view__diff">
          Difficulty: <strong :class="`diff--${session.difficulty}`">{{ session.difficulty }}</strong>
        </p>
      </div>
    </header>

    <main class="cat-view__main container container--wide">
      <CategorySelector
        :categories="categories"
        v-model="selectedCategory"
      />
    </main>

    <footer class="cat-view__footer container">
      <AppButton
        size="lg"
        full-width
        :disabled="!selectedCategory"
        @click="startGame"
      >
        Start Game 🚀
      </AppButton>
    </footer>
  </div>
</template>

<style scoped>
.cat-view {
  background: radial-gradient(ellipse at bottom right, #1a2a3e 0%, var(--bg-primary) 65%);
}

.cat-view__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  padding-bottom: 1rem;
}

.cat-view__back {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem 0;
  background: none;
  border: none;
  font-family: inherit;
  flex-shrink: 0;
  transition: color var(--transition-base);
}
.cat-view__back:hover { color: var(--text-primary); }

.cat-view__header-text { flex: 1; }

.cat-view__title {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--text-primary);
}

.cat-view__diff {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 0.1rem;
}

.diff--easy   { color: var(--accent-green); }
.diff--medium { color: var(--accent-yellow); }
.diff--hard   { color: var(--accent-red); }

.cat-view__main {
  flex: 1;
  overflow-y: auto;
  padding-top: 0.5rem;
  padding-bottom: 1rem;
}

.cat-view__footer {
  padding: 1rem;
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255,255,255,0.06);
  background: var(--bg-primary);
}

/* ── Landscape mobile ──────────────────────────────────────── */
@media (orientation: landscape) and (max-height: 500px) {
  .cat-view__header {
    padding-top: 0.6rem;
    padding-bottom: 0.6rem;
  }

  .cat-view__title { font-size: 1.1rem; }

  .cat-view__main {
    padding-top: 0.4rem;
    padding-bottom: 0.5rem;
  }

  .cat-view__footer {
    padding-top: 0.6rem;
    padding-bottom: max(0.6rem, env(safe-area-inset-bottom));
  }
}
</style>
