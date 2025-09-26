<script setup lang="ts">
import { onMounted, ref } from 'vue'
import useVimeoFrame from '@/composables/useVimeoFrame.ts'

const vimeoPlayerContainer = ref<HTMLElement | null>(null)
const player = useVimeoFrame(vimeoPlayerContainer, {
  id: 1065067443,
  background: true,
  autoplay: true,
})

onMounted(() => {
  // player.value?.pause()
  // console.dir(vimeoPlayerContainer.value)
})
</script>

<template>
  <div>
    <div ref="vimeoPlayerContainer" class="vimeo-container screen-height" />
  </div>
</template>

<style lang="scss">
.vimeo-container {
  pointer-events: none;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  transform: translateZ(0);
  user-select: none;

  iframe {
    outline: none;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1.01);
    height: max(calc(100 * var(--vh)), calc(100vw * 0.56497));
    width: calc(177 * var(--vh));
    min-width: 100vw;
  }
}
</style>

<style scoped></style>
