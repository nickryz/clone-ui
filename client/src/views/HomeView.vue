<script setup lang="ts"></script>

<template>
  <div v-for="n in 5" style="min-height: 100vh" :key="n">
    {{ n }}
  </div>
</template>
