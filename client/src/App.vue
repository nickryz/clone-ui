<script setup lang="ts">
import { type Component, onMounted, ref } from 'vue'
import { RouterView } from 'vue-router'
import ScrollLay from '@/components/app/ScrollLay.vue'
import MainHeader from '@/components/app/MainHeader.vue'
import OverlayRoute from '@/components/app/OverlayRoute.vue'
import { useOverlayStore } from '@/stores/overlay.ts'

const overlayStore = useOverlayStore()

const overlay = ref<Component | null>(null)

onMounted(() => {
  if (overlay.value) overlayStore.register(overlay.value)
})
</script>

<template>
  <!-- Smooth Scroll -->
  <ScrollLay />
  <!-- Overlay (transition) -->
  <OverlayRoute ref="overlay" />
  <!-- Main Content -->
  <MainHeader />
  <RouterView />
  <!--  <button @click="onClick" style="position: fixed; z-index: 20000; top: 100px">Click</button>-->
</template>

<style></style>
