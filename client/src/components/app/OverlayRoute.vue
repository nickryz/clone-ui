<script lang="ts">
export interface OverlayComponent {
  show: () => Promise<void>
  hide: () => Promise<void>
}
</script>

<script setup lang="ts">
import gsap from 'gsap'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

interface Props {
  stripes?: number
}

const props = withDefaults(defineProps<Props>(), {
  stripes: 5,
})

const stripeElements = ref<HTMLElement | null>(null)

const targetVisible = ref<boolean>(false)

const gsapContext = gsap.context(() => {})
let tlShow: null | GSAPTimeline = null
let tlHide: null | GSAPTimeline = null

let tlShowPromise: null | Promise<void> = null
let tlHidePromise: null | Promise<void> = null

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

    // Show timeline
    tlShow = gsap.timeline({ paused: true })
    tlShow.to(stripeElements.value, {
      ...gsapDefault,
      yPercent: 0,
      rotation: 0,
    })

    // Hide timeline
    tlHide = gsap.timeline({ paused: true })
    tlHide.to(stripeElements.value, {
      ...gsapDefault,
      yPercent: -110,
      rotation: 6,
    })
  })
})

onUnmounted(() => {
  gsapContext?.revert()
  tlShow?.kill()
  tlHide?.kill()
  tlShowPromise = tlHidePromise = null
})

async function show(): Promise<void> {
  targetVisible.value = true
  if (tlShowPromise) return tlShowPromise

  await nextTick()
  await tlHidePromise

  tlShowPromise = new Promise<void>((resolve) => {
    tlShow?.eventCallback('onComplete', () => {
      tlShow?.eventCallback('onComplete', null)
      console.log('show')

      tlShowPromise = null
      if (!targetVisible.value) hide()
      resolve()
    })

    tlShow?.play(0)
  })

  return tlShowPromise
}

async function hide(): Promise<void> {
  targetVisible.value = false
  if (tlHidePromise) return tlHidePromise

  await nextTick()
  await tlShowPromise

  tlHidePromise = new Promise<void>((resolve) => {
    tlHide?.eventCallback('onComplete', () => {
      tlHide?.eventCallback('onComplete', null)
      console.log('hide')

      tlHidePromise = null
      if (targetVisible.value) show()
      resolve()
    })

    tlHide?.play(0)
  })

  return tlHidePromise
}

defineExpose<OverlayComponent>({ show, hide })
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
