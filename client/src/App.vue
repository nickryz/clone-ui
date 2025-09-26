<script setup lang="ts">
import ScrollLay from '@/components/app/ScrollLay.vue'
import MainHeader from '@/components/app/MainHeader.vue'
import AnimateRouterWrap from '@/components/app/AnimateRouterWrap.vue'
import useVh from '@/composables/useVh.ts'

useVh()
</script>

<template>
  <MainHeader />
  <!-- Smooth Scroll -->
  <ScrollLay>
    <!-- Main Content -->
    <AnimateRouterWrap />
  </ScrollLay>
</template>

<style></style>
