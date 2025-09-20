import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface PageStore {
  data: null | object | Promise<object>
}

export const usePageStore = defineStore('page', () => {
  const data = ref<PageStore['data']>(null)

  return { data }
})
