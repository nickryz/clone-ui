<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { VueLenis } from 'lenis/vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGlobalStore } from '@/stores/global.ts'

const globalStore = useGlobalStore()
const lenisRef = ref<typeof VueLenis | null>(null)

const update = (time: number) => {
  lenisRef.value?.lenis.raf(time * 1000)
}

// if using GSAP ScrollTrigger, remember to register the plugin
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  if (!lenisRef.value?.lenis) return

  //  if using GSAP ScrollTrigger, update ScrollTrigger on scroll
  lenisRef.value.lenis.on('scroll', ScrollTrigger.update)

  // add the Lenis requestAnimationFrame (raf) method to GSAP's ticker
  // this ensures Lenis's smooth scroll animation updates on each GSAP tick
  gsap.ticker.add(update)

  // disable lag smoothing in GSAP to prevent any delay in scroll animations
  gsap.ticker.lagSmoothing(0)
})

onUnmounted(() => {
  gsap.ticker.remove(update)
  lenisRef.value?.lenis?.kill()
})

watch(
  () => globalStore.isScrolling,
  (value) => {
    const lenis = lenisRef.value?.lenis
    return value ? lenis?.start() : lenis?.stop()
  },
)
</script>

<template>
  <VueLenis root ref="lenisRef" :options="{ autoRaf: false }" />
  <slot />
</template>
