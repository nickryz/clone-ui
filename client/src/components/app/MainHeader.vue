<script setup lang="ts">
import { RouterLink } from 'vue-router'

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
          <RouterLink :to="nav.href" class="nav-link">
            <div class="nav-link-inner">
              <span>{{ nav.title }}</span>
              <span class="duplicate">{{ nav.title }}</span>
            </div>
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
  z-index: 10;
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
  text-decoration: none;
  color: var(--color-gray);
  @include font-size('4xl');

  span {
    line-height: 0.8;
    padding-top: 0.1em;
    transform-origin: bottom left;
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
    color: var(--color-white);

    .nav-link-inner:after {
      transform: scaleX(1) rotate(0.001deg);
      background-color: var(--color-white);
    }

    span {
      transform: translateY(-105%) rotate(-15deg);

      &.duplicate {
        transform: translateY(0) rotate(0.001deg);
      }
    }
  }
}

.nav-link-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0.1em 0;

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
      transform var(--animation-primary),
      background-color var(--animation-primary);
    background: var(--color-gray);
  }
}
</style>
