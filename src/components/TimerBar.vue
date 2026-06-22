<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  progress: number  // 0–1
  seconds: number
}>()

const color = computed(() => {
  if (props.progress > 0.5) return 'var(--accent-green)'
  if (props.progress > 0.25) return 'var(--accent-yellow)'
  return 'var(--accent-red)'
})

const pct = computed(() => Math.max(0, Math.min(1, props.progress)) * 100)
</script>

<template>
  <div class="timer-bar" role="progressbar" :aria-valuenow="seconds" aria-valuemin="0">
    <div class="timer-bar__track">
      <div
        class="timer-bar__fill"
        :style="{ width: `${pct}%`, background: color }"
      />
    </div>
    <span class="timer-bar__label" :style="{ color }">{{ seconds }}s</span>
  </div>
</template>

<style scoped>
.timer-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.timer-bar__track {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.timer-bar__fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width 0.9s linear, background 0.5s ease;
}

.timer-bar__label {
  font-size: 1rem;
  font-weight: 700;
  min-width: 2.8rem;
  text-align: right;
  font-variant-numeric: tabular-nums;
  transition: color 0.5s ease;
}
</style>
