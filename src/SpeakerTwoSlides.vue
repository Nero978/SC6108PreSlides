<script setup>
import {
  ArrowRight,
  CalendarDays,
  ChartColumnIncreasing,
  GitBranch,
  MousePointer2,
  ScanLine,
  Shuffle,
} from '@lucide/vue'
import AnimatedNumber from './AnimatedNumber.vue'
import { modelParts, results } from './slides.js'

const modelIcons = [ScanLine, MousePointer2, GitBranch, ChartColumnIncreasing]
const example = results.find((row) => row.stake === 30)

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})
</script>

<template>
  <template v-if="slideId === 'reorg'">
    <div class="slide-body split-layout reorg-layout" data-enter>
      <p class="deck-lede">
        Blocks B and C are on competing branches that share block A.
      </p>
      <div class="panel reorg-graph">
        <div class="reorg-node reorg-parent">
          <strong>Block A</strong>
          <span>Shared parent</span>
        </div>
        <div class="reorg-routes" aria-hidden="true">
          <span class="reorg-stem"></span>
          <span class="reorg-route reorg-route--original"></span>
          <span class="reorg-route reorg-route--alternative"></span>
        </div>
        <div class="reorg-node reorg-original">
          <strong>Block B</strong>
          <span>Original branch</span>
          <span class="reorg-dropped" v-bind="reveal(1)">Excluded</span>
        </div>
        <div class="reorg-node reorg-alternative">
          <strong>Block C</strong>
          <span>Competing branch</span>
        </div>
        <span class="reorg-badge" aria-hidden="true">Canonical chain</span>
        <span class="sr-only"
          >Before the reorg, A followed by B is the canonical chain.</span
        >
      </div>
      <p class="slide-caption" v-bind="reveal(1)">
        The canonical chain switches from <strong>A → B</strong> to
        <strong>A → C</strong>. Block A stays in place.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'reorg-seed'">
    <div class="slide-body reorg-mix-layout" data-enter>
      <p class="deck-lede">
        Only blocks on the canonical chain contribute to the mix.
      </p>
      <div class="reorg-mix-comparison">
        <div
          class="reorg-mix"
          role="group"
          aria-label="Reveal contributions combined by XOR"
        >
          <div class="panel reorg-mix-part">
            <h2>A</h2>
            <p>Reveal</p>
          </div>
          <span class="reorg-mix-xor">
            <span aria-hidden="true">⊕</span>
            <span class="sr-only">XOR</span>
          </span>
          <div class="reorg-mix-change">
            <div class="panel accent-panel reorg-mix-part reorg-mix-before">
              <h2>B</h2>
              <p>Reveal</p>
            </div>
            <div class="panel accent-panel reorg-mix-part reorg-mix-after">
              <h2>C</h2>
              <p>Reveal</p>
            </div>
          </div>
        </div>
        <div v-bind="reveal(2)">
          <table
            class="results-table reorg-mix-table"
            aria-label="Reveal inclusion before and after the reorg"
          >
            <thead>
              <tr>
                <th scope="col">Block</th>
                <th scope="col">Before the reorg</th>
                <th scope="col">After the reorg</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">A</th>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">B</th>
                <td class="reorg-mix-included">Included</td>
                <td>Excluded</td>
              </tr>
              <tr>
                <th scope="row">C</th>
                <td>Excluded</td>
                <td class="reorg-mix-included">Included</td>
              </tr>
            </tbody>
          </table>
          <div class="reorg-mix-context">
            <p>
              <strong>RANDAO forking</strong> can change which reveals enter the
              mix near an epoch boundary.
            </p>
            <p>
              <strong>Transaction inclusion</strong> can change too.
              Transactions from B may need to be included again.
            </p>
          </div>
        </div>
      </div>
      <p class="reorg-mix-takeaway" v-bind="reveal(3)">
        A different mix can change the seed and who gets to propose future
        blocks.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'model'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        A Markov decision process (MDP) compares choices and their effects
        across many epochs.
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
    </div>
  </template>

  <template v-else-if="slideId === 'model-epochs'">
    <div class="slide-body split-layout" data-enter>
      <p class="deck-lede">
        One epoch’s outcome can change the options available later.
      </p>
      <div
        class="epoch-transition"
        role="group"
        aria-label="How the model connects decisions across epochs"
      >
        <div class="panel epoch-period epoch-period--current">
          <p class="card-label">Current epoch</p>
          <h2 class="process-title">
            <MousePointer2 aria-hidden="true" />
            Decision
          </h2>
          <p class="epoch-detail">
            A choice can change which reveals enter the mix.
          </p>
        </div>
        <div class="epoch-bridge">
          <div class="epoch-seed">
            <Shuffle aria-hidden="true" />
            <span>RANDAO seed</span>
          </div>
          <span class="epoch-connector" aria-hidden="true"><ArrowRight /></span>
        </div>
        <div class="panel accent-panel epoch-period epoch-period--later">
          <p class="card-label">Later epoch</p>
          <h2 class="process-title">
            <CalendarDays aria-hidden="true" />
            Proposer schedule
          </h2>
          <p class="epoch-detail">The seed affects who gets proposal slots.</p>
          <div class="epoch-state" v-bind="reveal(1)">
            <ScanLine class="epoch-state-mark" aria-hidden="true" />
            <p>The new schedule shapes the pool’s available choices.</p>
          </div>
        </div>
      </div>
      <p class="slide-caption" v-bind="reveal(1)">
        The model counts gains and costs across many epochs.
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'result-example'">
    <div class="slide-body results-layout" data-enter>
      <p class="deck-lede">Modeled long-term share of proposal slots</p>
      <div class="result-example">
        <table class="results-table">
          <thead>
            <tr>
              <th scope="col">Total stake</th>
              <th scope="col">Selfish mixing</th>
              <th scope="col">Mixing + forking</th>
            </tr>
          </thead>
          <tbody>
            <tr class="focal">
              <th scope="row">{{ example.stake }}%</th>
              <td>{{ example.mixing }}%</td>
              <td>{{ example.combined }}%</td>
            </tr>
          </tbody>
        </table>
        <div class="card-grid result-comparisons">
          <div class="result-comparison" v-bind="reveal(1)">
            <h2>Gain from selfish mixing</h2>
            <p>{{ example.mixing }}% − {{ example.stake }}%</p>
            <strong
              ><AnimatedNumber
                :value="example.mixing - example.stake"
                :decimals="2"
                prefix="+"
            /></strong>
            <p>percentage points</p>
          </div>
          <div class="result-comparison" v-bind="reveal(2)">
            <h2>Gain from adding forking</h2>
            <p>{{ example.combined }}% − {{ example.mixing }}%</p>
            <strong
              ><AnimatedNumber
                :value="example.combined - example.mixing"
                :decimals="2"
                prefix="+"
            /></strong>
            <p>percentage points</p>
          </div>
          <div class="result-comparison" v-bind="reveal(3)">
            <h2>Combined gain over stake</h2>
            <p>{{ example.combined }}% − {{ example.stake }}%</p>
            <strong
              ><AnimatedNumber
                :value="example.combined - example.stake"
                :decimals="2"
                prefix="+"
            /></strong>
            <p>percentage points</p>
          </div>
        </div>
      </div>
    </div>
  </template>

  <template v-else-if="slideId === 'results'">
    <div class="slide-body results-layout" data-enter>
      <p class="deck-lede">Modeled long-term share of proposal slots</p>
      <table class="results-table">
        <thead>
          <tr>
            <th scope="col">Total stake</th>
            <th scope="col">Selfish mixing</th>
            <th scope="col">Mixing + forking</th>
            <th scope="col">Gain from forking (pp)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in results" :key="row.stake">
            <th scope="row">{{ row.stake }}%</th>
            <td>{{ row.mixing }}%</td>
            <td>{{ row.combined }}%</td>
            <td class="result-gain">
              +{{ (row.combined - row.mixing).toFixed(2) }}
            </td>
          </tr>
        </tbody>
      </table>
      <p class="slide-caption">
        In these examples, larger pools gain more from adding forking.
      </p>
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
