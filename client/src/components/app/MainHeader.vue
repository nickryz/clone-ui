<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SlideText from '@/components/elements/SlideText.vue'

const navList = [
  {
    title: 'Work',
    href: '/work',
  },
  {
    title: 'Services',
    href: '/services',
  },
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'About',
    href: '/about',
  },
  {
    title: 'Contact',
    href: '/contact',
  },
]
</script>
<template>
  <header class="main-header">
    <nav>
      <ul class="nav-list">
        <li v-for="nav in navList" :key="nav.title" class="nav-item">
          <RouterLink :to="nav.href" class="nav-link" activeClass="nav-link--active">
            <SlideText :text="nav.title" class="nav-text" />
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style lang="scss">
.main-header {
  padding: var(--row-gap) var(--container-padding);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000000;
  width: 100%;
}

.nav-list {
  list-style: none;
  padding-left: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-link {
  color: var(--color-gray);
  text-decoration: none;
  display: block;
  position: relative;
  line-height: 1;
  @include font-size('2xl');

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    height: 0.03em;
    width: 100%;
    transform: scaleX(0) rotate(0.001deg);
    transform-origin: left center;
    transition:
      transform var(--animation-expo),
      background-color var(--animation-expo);
    background: var(--color-gray);
  }

  &:hover:after,
  &--active:after {
    transform: scaleX(1) rotate(0.001deg);
  }

  &:hover:after {
    background-color: var(--color-white);
  }
}
</style>
