<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  fullWidth: false
})
</script>

<template>
  <button
    :class="[
      'btn',
      `btn--${props.variant}`,
      `btn--${props.size}`,
      { 'btn--full': props.fullWidth }
    ]"
    :disabled="props.disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  border-radius: var(--radius-full);
  transition: transform var(--transition-base), box-shadow var(--transition-base), background var(--transition-base), opacity var(--transition-base);
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  white-space: nowrap;
}

.btn:active:not(:disabled) {
  transform: scale(0.96);
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* sizes */
.btn--sm  { padding: 0.5rem 1.1rem; font-size: 0.875rem; }
.btn--md  { padding: 0.75rem 1.75rem; font-size: 1rem; }
.btn--lg  { padding: 1rem 2.25rem; font-size: 1.15rem; min-height: 56px; }

.btn--full { width: 100%; }

/* variants */
.btn--primary {
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  color: #fff;
  box-shadow: 0 4px 20px rgba(79, 142, 247, 0.35);
}
.btn--primary:hover:not(:disabled) {
  box-shadow: 0 6px 28px rgba(79, 142, 247, 0.5);
  transform: translateY(-1px);
}

.btn--secondary {
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 1px solid rgba(255,255,255,0.1);
}
.btn--secondary:hover:not(:disabled) {
  background: var(--bg-card);
  border-color: rgba(255,255,255,0.2);
}

.btn--ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid rgba(255,255,255,0.12);
}
.btn--ghost:hover:not(:disabled) {
  background: rgba(255,255,255,0.06);
  color: var(--text-primary);
}

.btn--danger {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  box-shadow: 0 4px 20px rgba(239, 68, 68, 0.35);
}
.btn--danger:hover:not(:disabled) {
  box-shadow: 0 6px 28px rgba(239, 68, 68, 0.5);
  transform: translateY(-1px);
}

.btn--success {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.35);
}
.btn--success:hover:not(:disabled) {
  box-shadow: 0 6px 28px rgba(34, 197, 94, 0.5);
  transform: translateY(-1px);
}
</style>
