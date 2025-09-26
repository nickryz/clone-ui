import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface GlobalStore {
  isScrolling: boolean
  overlay: boolean
  overlayShowDuration: number
}

export const useGlobalStore = defineStore('global', () => {
  const overlay = ref<GlobalStore['overlay']>(false)
  const isScrolling = ref<GlobalStore['isScrolling']>(false)

  return { overlay, isScrolling }
})
