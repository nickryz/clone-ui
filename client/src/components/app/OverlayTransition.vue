<script setup lang="ts">
import gsap from 'gsap'
import { onMounted, onUnmounted, ref, watch } from 'vue'

interface Props {
  stripes?: number
  show?: boolean
}

const emits = defineEmits(['init'])

const props = withDefaults(defineProps<Props>(), {
  stripes: 5,
  show: false,
})

const stripeElements = ref<HTMLElement | null>(null)

const gsapContext = gsap.context(() => {})
let tl: null | GSAPTimeline = null

const gsapDefault = {
  stagger: 0.05,
  duration: 0.3,
}

onMounted(() => {
  gsapContext.add(() => {
    gsap.set(stripeElements.value, {
      yPercent: 110,
      rotation: -6,
    })

    tl = gsap.timeline({
      paused: true,
    })
    tl.to(stripeElements.value, {
      ...gsapDefault,
      yPercent: 0,
      rotation: 0,
      onStart: () => {},
      onComplete: () => {
        if (!props.show) hideOverlay()
      },
    })
    tl.addLabel('out')
    tl.to(Array(stripeElements.value)?.reverse(), {
      ...gsapDefault,
      yPercent: -110,
      rotation: 6,
      onComplete: () => {
        if (props.show) showOverlay()
      },
    })

    emits('init', { duration: tl.totalDuration() })
  })
})

onUnmounted(() => {
  tl?.kill()
  gsapContext?.kill(true)
})

function showOverlay() {
  if (tl?.isActive()) return
  tl?.seek(0).addPause('out').play()
}

function hideOverlay() {
  tl?.removePause('out')
  tl?.play()
}

watch(
  () => props.show,
  (value) => {
    return value ? showOverlay() : hideOverlay()
  },
)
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
