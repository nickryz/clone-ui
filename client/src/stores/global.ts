import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface GlobalStore {
  isFirstNavigation: boolean
  isScrolling: boolean
  overlay: boolean
  overlayShowDuration: number
}

export const useGlobalStore = defineStore('global', () => {
  const overlay = ref<GlobalStore['overlay']>(false)
  const isScrolling = ref<GlobalStore['isScrolling']>(false)
  const isFirstNavigation = ref<GlobalStore['isFirstNavigation']>(true)
  const overlayShowDuration = ref<GlobalStore['overlayShowDuration']>(1)

  return { overlay, isScrolling, isFirstNavigation, overlayShowDuration }
})
