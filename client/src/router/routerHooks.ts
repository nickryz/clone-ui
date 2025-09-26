import { useGlobalStore } from '@/stores/global.ts'
import { usePageStore } from '@/stores/page.ts'

export async function beforeEach() {
  const globalStore = useGlobalStore()
  const pageStore = usePageStore()

  // stop scroll
  globalStore.isScrolling = false

  // prefetch data for pagen
  pageStore.data = new Promise((resolve) => {
    setTimeout(resolve, 2000)
  })

  return true
}

export async function afterEach() {
  const globalStore = useGlobalStore()
  const pageStore = usePageStore()

  await pageStore.data

  // enable scroll
  globalStore.isScrolling = true

  return true
}
