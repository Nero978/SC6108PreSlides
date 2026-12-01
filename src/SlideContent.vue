<script setup>
import { ArrowUpRight, ChartColumn, GitBranch, Shuffle } from '@lucide/vue'
import ntuLogo from './assets/ntu-logo.png'
import SpeakerArtwork from './SpeakerArtwork.vue'
import SpeakerOneSlides from './SpeakerOneSlides.vue'
import SpeakerTwoSlides from './SpeakerTwoSlides.vue'
import SpeakerThreeSlides from './SpeakerThreeSlides.vue'
import { speakers } from './slides.js'

const speakerSlides = [SpeakerOneSlides, SpeakerTwoSlides, SpeakerThreeSlides]

const props = defineProps({
  slide: { type: Object, required: true },
  step: { type: Number, required: true },
  speakerNumber: { type: Number, required: true },
})

defineEmits(['jump'])

function reveal(at) {
  return {
    'data-reveal': at,
    'aria-hidden': props.step < at ? 'true' : undefined,
    class: { 'pending-reveal': props.step < at },
  }
}
</script>

<template>
  <header
    v-if="slide.id !== 'cover' && !slide.speaker"
    class="slide-heading"
    data-enter
  >
    <p class="eyebrow">{{ slide.section }}</p>
    <h1>{{ slide.title }}</h1>
  </header>

  <template v-if="slide.id === 'cover'">
    <div class="cover-copy" data-enter>
      <div class="cover-brand">
        <img :src="ntuLogo" alt="Nanyang Technological University, Singapore" />
      </div>
      <h1 aria-label="Forking the RANDAO">
        <span class="cover-title-line" aria-hidden="true">Forking the</span>
        <span class="cover-title-line cover-title-accent" aria-hidden="true"
          >RANDAO</span
        >
      </h1>
      <p class="cover-subtitle">
        Manipulating Ethereum’s Distributed Randomness Beacon
      </p>
      <div class="cover-credit">
        <p>{{ speakers.map((speaker) => speaker.name).join(', ') }}</p>
        <p>Msc in Blockchain, Nanyang Technological University, Singapore</p>
        <p class="cover-course">
          SC6108-BLOCKCHAIN &amp; SMART CONTRACT SECURITY
        </p>
      </div>
    </div>
    <div class="cover-visual" data-enter>
      <div class="orbital" aria-hidden="true">
        <span class="orbit outer"></span>
        <span class="orbit middle"></span>
        <span class="orbit inner"></span>
        <div class="orbit-path"><span class="orbit-node node-one"></span></div>
        <div class="orbit-path"><span class="orbit-node node-two"></span></div>
        <div class="orbit-path">
          <span class="orbit-node node-three"></span>
        </div>
        <div class="orbit-core">⊕</div>
      </div>
      <p class="paper-credit">
        Nagy, Tapolcai, Seres &amp; Ladóczki · ACM CCS 2025
      </p>
    </div>
  </template>

  <div v-else-if="slide.speaker" class="speaker-intro">
    <div>
      <SpeakerArtwork :motif="slide.speaker.artwork" data-enter />
      <p class="eyebrow" data-enter>
        {{ slide.section }}
        <span class="speaker-time">· {{ slide.speaker.time }}</span>
      </p>
      <h1>{{ slide.title }}</h1>
      <p class="speaker-topic" data-enter>{{ slide.speaker.topic }}</p>
    </div>
    <ul class="speaker-agenda" aria-label="Topics in this section">
      <li v-for="item in slide.speaker.agenda" :key="item.title" data-enter>
        <h2>{{ item.title }}</h2>
        <p>{{ item.detail }}</p>
      </li>
    </ul>
  </div>

  <template v-else-if="slide.id === 'qa'">
    <div class="slide-body qa-layout" data-enter>
      <p class="deck-lede">Revisit a figure or result during Q&amp;A.</p>
      <div class="qa-links">
        <button
          type="button"
          class="panel text-card"
          @click="$emit('jump', 'seed')"
        >
          <span class="qa-link-label"><Shuffle /> RANDAO mix</span>
          <ArrowUpRight />
        </button>
        <button
          type="button"
          class="panel text-card"
          @click="$emit('jump', 'results')"
        >
          <span class="qa-link-label"><ChartColumn /> Model results</span>
          <ArrowUpRight />
        </button>
        <button
          type="button"
          class="panel text-card"
          @click="$emit('jump', 'lido')"
        >
          <span class="qa-link-label"><GitBranch /> Lido cases</span>
          <ArrowUpRight />
        </button>
      </div>
      <a
        class="paper-link"
        href="https://doi.org/10.1145/3719027.3744852"
        target="_blank"
        rel="noopener noreferrer"
        >Read the ACM CCS 2025 paper ↗</a
      >
    </div>
  </template>

  <component
    :is="speakerSlides[speakerNumber - 1]"
    v-else
    :slide-id="slide.id"
    :reveal="reveal"
    v-bind="slide.id === 'slots' ? { step } : {}"
  />

  <p v-if="slide.source" class="slide-source">{{ slide.source }}</p>
</template>
