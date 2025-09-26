<script setup lang="ts">
import { RouterView } from 'vue-router'
import OverlayRoute from '@/components/app/OverlayRoute.vue'
import { nextTick, ref } from 'vue'

type TransitionHookHandler = (el: Element, done: () => void) => void

const overlay = ref<InstanceType<typeof OverlayRoute> | null>(null)
const firstRender = ref<boolean>(true)

const onEnter: TransitionHookHandler = async (el, done) => {
  if (firstRender.value) {
    await nextTick()
    done()
  } else overlay.value?.hide(done)
}

const onLeave: TransitionHookHandler = async (el, done) => {
  if (firstRender.value) {
    firstRender.value = false
    await nextTick()
    done()
  } else overlay.value?.show(done)
}
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <Transition :css="false" mode="out-in" @enter="onEnter" @leave="onLeave">
      <Component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
  <!-- Overlay (transition) -->
  <Teleport to="body">
    <OverlayRoute ref="overlay" />
  </Teleport>
</template>

<style scoped></style>
