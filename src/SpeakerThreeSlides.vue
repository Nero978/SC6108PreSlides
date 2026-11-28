<script setup>
import AnimatedNumber from './AnimatedNumber.vue'

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})
</script>

<template>
  <template v-if="slideId === 'mainnet'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        September 2022 to October 2024 · Missed tail slots and short
        reorganizations
      </p>
      <div class="panel mainnet-panel" v-bind="reveal(1)">
        <h2>Lido’s missed-tail-slot test</h2>
        <div class="card-grid">
          <div>
            <strong><AnimatedNumber :value="746" /></strong>
            <p>observed future slots</p>
          </div>
          <div>
            <strong><AnimatedNumber :value="752" prefix="≈" /></strong>
            <p>expected future slots</p>
          </div>
        </div>
        <p><b>p ≈ 0.61</b> · The test found no significant excess.</p>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'lido'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        Both cases produced the same difference in future proposal slots.
      </p>
      <div class="card-grid">
        <div class="panel feature-card accent-panel">
          <span class="card-label">Observed chain</span>
          <strong><AnimatedNumber :value="8" /></strong>
          <p>Lido slots after the reorg</p>
          <div class="lido-slots" aria-hidden="true">
            <span v-for="slot in 8" :key="slot"></span>
          </div>
        </div>
        <div class="panel feature-card" v-bind="reveal(1)">
          <span class="card-label">Reconstructed chain</span>
          <strong><AnimatedNumber :value="7" /></strong>
          <p>Lido slots without the reorg</p>
          <div class="lido-slots" aria-hidden="true">
            <span
              v-for="slot in 8"
              :key="slot"
              :class="{ 'unfilled-slot': slot === 8 }"
            ></span>
          </div>
        </div>
      </div>
      <p class="slide-caption" v-bind="reveal(2)">
        The two cases are insufficient to establish deliberate manipulation.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'defenses'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        Ethereum needs randomness that is fast to produce and hard to bias.
      </p>
      <div class="card-grid">
        <div class="panel text-card">
          <h2>Reduce opportunities</h2>
          <p>Adjust epoch length or rules that affect short reorganizations.</p>
        </div>
        <div class="panel text-card accent-panel" v-bind="reveal(1)">
          <h2>Redesign the beacon</h2>
          <p>
            Verifiable delay functions introduce timing and hardware costs.
            Weighted threshold VRFs face a scaling challenge.
          </p>
        </div>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'takeaway'">
    <div class="slide-body takeaway-layout" data-enter>
      <div class="takeaway-grid">
        <div>
          <h2>Mechanism</h2>
          <p>A reorg can change which reveals contribute to the seed.</p>
        </div>
        <div>
          <h2>Model</h2>
          <p>
            Adding forking raises the estimated proposal share from 31.45% to
            32.84% at 30% stake.
          </p>
        </div>
        <div>
          <h2>Mainnet</h2>
          <p>
            The study found no statistically significant evidence of systematic
            manipulation.
          </p>
        </div>
      </div>
    </div>
  </template>
</template>
