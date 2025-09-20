import { useGlobalStore } from '@/stores/global.ts'
import { usePageStore } from '@/stores/page.ts'
import { useOverlayStore } from '@/stores/overlay.ts'

export default async function afterEach() {
  const globalStore = useGlobalStore()
  const overlayStore = useOverlayStore()
  const pageStore = usePageStore()

  await pageStore.data

  // hide overlay
  await overlayStore.hide()
  // enable scroll
  globalStore.isScrolling = true

  return true
}
