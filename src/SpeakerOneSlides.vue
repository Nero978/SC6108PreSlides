<script setup>
import { ArrowRight, Boxes, CalendarClock, Shuffle } from '@lucide/vue'
import AnimatedNumber from './AnimatedNumber.vue'

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})
</script>

<template>
  <template v-if="slideId === 'lottery'">
    <div class="slide-body split-layout lottery-layout" data-enter>
      <div class="card-grid">
        <div class="panel feature-card">
          <span class="card-label">Your pool holds</span>
          <strong><AnimatedNumber :value="30" suffix="%" /></strong>
          <p>of Ethereum’s total stake</p>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
        <div class="panel feature-card accent-panel" v-bind="reveal(1)">
          <span class="card-label">Expected baseline</span>
          <strong><AnimatedNumber :value="30" prefix="≈" suffix="%" /></strong>
          <p>of proposal opportunities over time</p>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
      </div>
      <div class="lottery-question" v-bind="reveal(2)">
        <span class="lottery-divider" data-sweep aria-hidden="true"></span>
        <h2 data-after-sweep>Can a staking pool influence the lottery?</h2>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'slots'">
    <div class="slide-body slot-layout" data-enter>
      <div class="metric-row">
        <div>
          <strong
            ><AnimatedNumber :value="12" /><span class="metric-unit"
              >s</span
            ></strong
          >
          <p>per slot</p>
        </div>
        <div>
          <strong><AnimatedNumber :value="32" /></strong>
          <p>slots per epoch</p>
        </div>
      </div>
      <div class="timeline panel">
        <div class="timeline-heading">
          <h2>One epoch</h2>
          <span>~6.4 minutes</span>
        </div>
        <div
          class="slots"
          aria-label="32 slots, with one selected slot and four tail slots"
        >
          <span
            v-for="slot in 32"
            :key="slot"
            :class="{ selected: slot === 9, tail: slot > 28 }"
          ></span>
        </div>
        <div class="timeline-labels">
          <span>One selected proposer per slot</span><span>Tail slots</span>
        </div>
      </div>
      <p class="slide-caption">
        More proposal slots give a pool more opportunities to earn rewards.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'seed'">
    <div class="slide-body seed-layout" data-enter>
      <div
        class="process"
        aria-label="Canonical blocks provide reveals, which are mixed and used for later proposer selection"
      >
        <div class="panel process-card">
          <h2 class="process-title"><Boxes /> Canonical blocks</h2>
          <div class="block-list" aria-label="Example blocks A, B and C">
            <span>A</span><span>B</span><span>C</span>
          </div>
          <p>One RANDAO reveal per included block</p>
        </div>
        <ArrowRight class="arrow" />
        <div class="panel process-card">
          <h2 class="process-title"><Shuffle /> RANDAO mix</h2>
          <strong class="process-symbol">⊕</strong>
          <p>Hash each reveal and combine using XOR</p>
        </div>
        <ArrowRight class="arrow" />
        <div class="panel process-card accent-panel">
          <h2 class="process-title"><CalendarClock /> Future proposers</h2>
          <strong class="process-symbol">e + 2</strong>
          <p>Selected using the mix from epoch <i>e</i></p>
        </div>
      </div>
      <div class="seed-comparison">
        <div class="panel comparison-line" v-bind="reveal(1)">
          <span>B included</span><strong>A ⊕ B ⊕ C</strong><span>→ Seed 1</span>
        </div>
        <div class="panel comparison-line" v-bind="reveal(2)">
          <span>B missing</span><strong>A ⊕ C</strong><span>→ Seed 2</span>
        </div>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'mixing'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        A pool can withhold <em>its own block</em> and leave its reveal out of
        the mix.
      </p>
      <div class="card-grid">
        <div class="panel feature-card">
          <span class="card-label">Publish now</span><strong>+1</strong>
          <p>Immediate block reward</p>
        </div>
        <div class="panel feature-card accent-panel" v-bind="reveal(1)">
          <span class="card-label">Withhold</span><strong>+2</strong>
          <p>Extra later proposal slots in this example</p>
        </div>
      </div>
      <p class="slide-caption" v-bind="reveal(1)">
        Illustrative example. The alternative schedule can also be worse.
      </p>
    </div>
  </template>
</template>
