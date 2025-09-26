<script setup lang="ts">
import gsap from 'gsap'
import { onMounted, onUnmounted, ref } from 'vue'

interface Props {
  stripes?: number
  duration?: number
  stagger?: number
}

const props = withDefaults(defineProps<Props>(), {
  stripes: 5,
  duration: 0.75,
  stagger: 0.05,
})

const stripeElements = ref<HTMLElement | null>(null)

const status = ref<'hidden' | 'showing' | 'show' | 'hiding'>('hidden')

let tl: null | gsap.core.Timeline = null

onMounted(() => {
  tl = initTimeline()
})

onUnmounted(() => {
  tl?.revert()
})

function initTimeline(): gsap.core.Timeline {
  gsap.set(stripeElements.value, { yPercent: 120, rotation: -6, scaleX: 2 })

  const tl = gsap.timeline({ paused: true })

  tl.call(() => {
    status.value = 'showing'
  })
  tl.to(stripeElements.value, {
    yPercent: 0,
    duration: props.duration,
    stagger: props.stagger,
    rotate: 0.001,
    scaleX: 1.001,
    transformOrigin: 'bottom center',
    ease: 'Expo.easeInOut',
  })
  tl.call(() => {
    status.value = 'show'
  })
  tl.addLabel('middle')
  tl.call(() => {
    status.value = 'hiding'
  })
  tl.to(
    stripeElements.value,
    {
      yPercent: -110,
      duration: props.duration,
      stagger: props.stagger,
      scaleX: 1.5,
      rotate: 6,
      ease: 'Expo.easeInOut',
    },
    '-=0.25',
  )
  tl.call(() => {
    status.value = 'hidden'
  })

  return tl
}

function show(cb: () => void) {
  if (status.value !== 'hidden') {
    tl?.eventCallback('onComplete', () => {
      show(cb)
      tl?.eventCallback('onComplete', null)
    })
  } else {
    tl?.addPause('middle', cb)
    tl?.play(0)
  }
}

function hide(cb: () => void) {
  tl?.eventCallback('onComplete', () => {
    cb()
    tl?.eventCallback('onComplete', null)
  })

  tl?.removePause('middle')
  tl?.play()
}

defineExpose({ show, hide })
</script>

<template>
  <div class="overlay">
    <div
      v-for="stripe in props.stripes"
      :key="stripe"
      ref="stripeElements"
      class="overlay-stripe"
    />
  </div>
</template>

<style scoped lang="scss">
.overlay {
  position: fixed;
  z-index: 100;
  overflow: hidden;
  display: flex;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.overlay-stripe {
  width: 100%;
  height: 100%;
  pointer-events: auto;
  background: var(--color-dark-gray);
  border-radius: 5px;
  transform: scale(1.1);
}
</style>
