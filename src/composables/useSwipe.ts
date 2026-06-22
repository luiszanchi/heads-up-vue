import { ref, onMounted, onUnmounted } from 'vue'

interface SwipeOptions {
  threshold?: number
  onSwipeRight?: () => void
  onSwipeLeft?: () => void
}

export function useSwipe(target: () => HTMLElement | null, options: SwipeOptions = {}) {
  const { threshold = 60, onSwipeRight, onSwipeLeft } = options

  const startX = ref(0)
  const startY = ref(0)
  const isDragging = ref(false)
  const deltaX = ref(0)

  function handleTouchStart(e: TouchEvent) {
    startX.value = e.touches[0].clientX
    startY.value = e.touches[0].clientY
    isDragging.value = true
    deltaX.value = 0
  }

  function handleTouchMove(e: TouchEvent) {
    if (!isDragging.value) return
    deltaX.value = e.touches[0].clientX - startX.value
    const deltaY = e.touches[0].clientY - startY.value
    // prevent vertical scroll when swiping horizontally
    if (Math.abs(deltaX.value) > Math.abs(deltaY)) {
      e.preventDefault()
    }
  }

  function handleTouchEnd() {
    if (!isDragging.value) return
    isDragging.value = false
    if (deltaX.value > threshold) {
      onSwipeRight?.()
    } else if (deltaX.value < -threshold) {
      onSwipeLeft?.()
    }
    deltaX.value = 0
  }

  onMounted(() => {
    const el = target()
    if (!el) return
    el.addEventListener('touchstart', handleTouchStart, { passive: true })
    el.addEventListener('touchmove', handleTouchMove, { passive: false })
    el.addEventListener('touchend', handleTouchEnd)
  })

  onUnmounted(() => {
    const el = target()
    if (!el) return
    el.removeEventListener('touchstart', handleTouchStart)
    el.removeEventListener('touchmove', handleTouchMove)
    el.removeEventListener('touchend', handleTouchEnd)
  })

  return { deltaX, isDragging }
}
