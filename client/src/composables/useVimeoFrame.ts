import Player from '@vimeo/player'
import type { VimeoEmbedParameters } from '@vimeo/player/types/formats.js'
import { onMounted, onUnmounted, type Ref, shallowRef } from 'vue'

export default function useVimeoFrame(
  container: Ref<HTMLIFrameElement | HTMLElement | string | null>,
  props: VimeoEmbedParameters,
) {
  const player = shallowRef<null | InstanceType<typeof Player>>(null)

  onMounted(() => {
    if (!container.value) {
      console.log('vimeo container was not found')
      return
    }
    player.value = new Player(container.value, props)
  })

  onUnmounted(() => {
    player.value?.destroy()
  })

  return player
}
