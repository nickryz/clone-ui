import { useGlobalStore } from '@/stores/global.ts'
import { useOverlayStore } from '@/stores/overlay.ts'
import { usePageStore } from '@/stores/page.ts'

export default async function beforeEach() {
  const globalStore = useGlobalStore()
  const overlayStore = useOverlayStore()
  const pageStore = usePageStore()

  // stop scroll
  globalStore.isScrolling = false

  // prefetch data for pagen
  pageStore.data = new Promise((resolve) => {
    setTimeout(resolve, 1000)
  })

  // if it is not the first navigation --> show overlay
  if (!globalStore.isFirstNavigation) {
    await overlayStore.show()
  }

  // set flag --> not first navigation for next routes
  if (globalStore.isFirstNavigation) globalStore.isFirstNavigation = false

  return true
}
