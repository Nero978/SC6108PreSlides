<script setup>
import {
  ChartColumnIncreasing,
  GitBranch,
  MousePointer2,
  ReceiptText,
  ScanLine,
  Shuffle,
} from '@lucide/vue'
import AnimatedNumber from './AnimatedNumber.vue'
import { modelParts, results } from './slides.js'

const modelIcons = [ScanLine, MousePointer2, GitBranch, ChartColumnIncreasing]

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})
</script>

<template>
  <template v-if="slideId === 'reorg'">
    <div class="slide-body split-layout reorg-layout" data-enter>
      <p class="deck-lede">
        Two branches share a parent. A reorg changes which branch the network
        adopts.
      </p>
      <div class="panel reorg-graph">
        <div class="reorg-node reorg-parent">
          <strong>Common parent</strong>
        </div>
        <div class="reorg-routes" aria-hidden="true">
          <span class="reorg-stem"></span>
          <span class="reorg-route reorg-route--original"></span>
          <span class="reorg-route reorg-route--alternative"></span>
        </div>
        <div class="reorg-node reorg-original">
          <span>Original branch</span>
          <strong>Honest block</strong>
          <span class="reorg-dropped" v-bind="reveal(1)">Excluded</span>
        </div>
        <div class="reorg-node reorg-alternative">
          <span>Competing branch</span>
          <strong>Alternative block</strong>
        </div>
        <span class="reorg-badge" aria-hidden="true">Canonical chain</span>
        <span class="sr-only"
          >The original branch starts as the canonical chain.</span
        >
        <span class="sr-only" v-bind="reveal(1)"
          >After the reorganization, the competing branch is canonical and the
          honest block is excluded.</span
        >
      </div>
      <div class="card-grid" v-bind="reveal(2)">
        <div class="panel reorg-effect">
          <Shuffle />
          <div>
            <h2>RANDAO</h2>
            <p>The dropped block’s reveal is left out of the mix.</p>
          </div>
        </div>
        <div class="panel reorg-effect">
          <ReceiptText />
          <div>
            <h2>Recent transactions</h2>
            <p>Transactions in that block can lose their inclusion.</p>
          </div>
        </div>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'model'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        A Markov decision process compares choices and their effects across many
        epochs.
      </p>
      <div class="model-grid">
        <div
          v-for="(part, index) in modelParts"
          :key="part.name"
          class="panel model-card"
          v-bind="reveal(index)"
        >
          <div class="model-card-mark">
            <component :is="modelIcons[index]" />
            <span class="model-index" aria-hidden="true">{{ index + 1 }}</span>
          </div>
          <h2>{{ part.name }}</h2>
          <p>{{ part.detail }}</p>
        </div>
      </div>
      <p class="slide-caption" v-bind="reveal(3)">
        A different future schedule can change what options the pool has next.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'results'">
    <div class="slide-body results-layout" data-enter>
      <p class="deck-lede">Modeled long-term share of proposal slots</p>
      <div class="results-grid">
        <table class="results-table">
          <thead>
            <tr>
              <th scope="col">Total stake</th>
              <th scope="col">Selfish mixing</th>
              <th scope="col">Mixing + forking</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in results"
              :key="row.stake"
              :class="{ focal: row.stake === '30%' }"
              v-bind="reveal(row.stake === '30%' ? 0 : 2)"
            >
              <th scope="row">{{ row.stake }}</th>
              <td>{{ row.mixing }}</td>
              <td>{{ row.combined }}</td>
            </tr>
          </tbody>
        </table>
        <div
          class="panel feature-card accent-panel result-callout"
          v-bind="reveal(1)"
        >
          <span class="card-label">Adding forking at 30% stake</span>
          <strong
            ><AnimatedNumber :value="1.39" :decimals="2" prefix="+"
          /></strong>
          <p>percentage points</p>
          <span class="result-baseline">+2.84 points vs. stake baseline</span>
        </div>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'limits'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        The result is an estimate of proposal slots under the paper’s
        assumptions.
      </p>
      <div class="card-grid">
        <div class="panel text-card">
          <h2>Limited slot patterns</h2>
          <p>The model evaluates a bounded window around epoch boundaries.</p>
        </div>
        <div class="panel text-card accent-panel">
          <h2>Equal slot rewards</h2>
          <p>The model counts slots equally. Actual block rewards can vary.</p>
        </div>
      </div>
      <p class="slide-caption">
        At 30% stake, adding forking raises the modeled share from 31.45% to
        32.84%.
      </p>
    </div>
  </template>
</template>
