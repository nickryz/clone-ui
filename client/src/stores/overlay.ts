import { defineStore } from 'pinia'
import type { OverlayComponent } from '@/components/app/OverlayRoute.vue'
import { ref } from 'vue'

export const useOverlayStore = defineStore('overlay', () => {
  const overlayRef = ref<OverlayComponent | null>(null)
  const targetVisible = ref<boolean>(false)

  function register(refInstance: OverlayComponent) {
    overlayRef.value = refInstance
  }

  async function show() {
    if (!overlayRef.value || targetVisible.value) return
    targetVisible.value = true
    return overlayRef.value?.show()
  }

  async function hide() {
    if (!overlayRef.value || !targetVisible.value) return
    targetVisible.value = false
    return overlayRef.value?.hide()
  }

  return { overlayRef, show, hide, register }
})
