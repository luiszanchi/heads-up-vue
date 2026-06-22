import { ref, computed, onUnmounted } from 'vue'

export function useTimer(initialSeconds = 60) {
  const secondsLeft = ref(initialSeconds)
  const isRunning = ref(false)
  const intervalId = ref<ReturnType<typeof setInterval> | null>(null)

  const progress = computed(() => secondsLeft.value / initialSeconds)
  const isExpired = computed(() => secondsLeft.value <= 0)

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    intervalId.value = setInterval(() => {
      if (secondsLeft.value > 0) {
        secondsLeft.value--
      } else {
        stop()
      }
    }, 1000)
  }

  function pause() {
    if (!isRunning.value) return
    isRunning.value = false
    if (intervalId.value !== null) {
      clearInterval(intervalId.value)
      intervalId.value = null
    }
  }

  function resume() {
    start()
  }

  function stop() {
    pause()
    secondsLeft.value = 0
  }

  function reset() {
    pause()
    secondsLeft.value = initialSeconds
  }

  function toggle() {
    if (isRunning.value) {
      pause()
    } else {
      resume()
    }
  }

  onUnmounted(() => {
    if (intervalId.value !== null) clearInterval(intervalId.value)
  })

  return { secondsLeft, isRunning, progress, isExpired, start, pause, resume, stop, reset, toggle }
}
