<script setup>
import { gsap } from 'gsap'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const title = ref(null)
let motion

onMounted(() => {
  motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(title.value, {
      autoAlpha: 0,
      y: 20,
      duration: 0.7,
      ease: 'power2.out',
    })
  })
})

onBeforeUnmount(() => motion?.revert())
</script>

<template>
  <main class="title-slide">
    <h1 ref="title">Forking the RANDAO</h1>
    <p>Manipulating Ethereum’s Distributed Randomness Beacon</p>
  </main>
</template>

<style>
body {
  margin: 0;
  background: #101827;
  color: #fff;
  font-family: system-ui, sans-serif;
}

.title-slide {
  box-sizing: border-box;
  min-height: 100svh;
  display: grid;
  align-content: center;
  gap: 1rem;
  padding: clamp(1.5rem, 8vw, 7rem);
}

h1,
p {
  margin: 0;
}

h1 {
  font-size: clamp(2.5rem, 8vw, 7rem);
  line-height: 1;
}

p {
  color: #c0cde4;
  font-size: clamp(1rem, 2.5vw, 1.75rem);
}
</style>
