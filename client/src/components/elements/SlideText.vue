<script setup lang="ts">
interface Props {
  text: string
  hoverColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  text: 'TEXT',
  hoverColor: 'var(--color-white)',
})
</script>

<template>
  <div class="slide-text">
    <span>{{ props.text }}</span>
    <span class="duplicate">{{ props.text }}</span>
  </div>
</template>

<style scoped lang="scss">
.slide-text {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  span {
    line-height: 0.8;
    padding: 0.1em 0;
    transform-origin: bottom left;
    user-select: none;
    transition:
      transform var(--animation-primary),
      color var(--animation-primary);

    &:not(.duplicate) {
      transform: translateY(0) rotate(0.001deg);
    }

    &.duplicate {
      position: absolute;
      left: 0;
      transform: translateY(105%) rotate(-15deg);
      transform-origin: top right;
      pointer-events: none;
    }
  }

  &:hover {
    color: v-bind('hoverColor');

    span {
      transform: translateY(-105%) rotate(-15deg);

      &.duplicate {
        transform: translateY(0) rotate(0.001deg);
      }
    }
  }
}
</style>
