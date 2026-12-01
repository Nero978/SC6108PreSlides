<script setup>
import AnimatedNumber from './AnimatedNumber.vue'

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})

// Each slide lists the talk's skeleton in speaking order, so it can be
// presented without reading notes. Reveal steps match the → presses in the
// script (speaker-scripts.js).
const mainnetSteps = [
  {
    title: 'Real data: Ethereum, 2022–2024',
    detail: 'They looked at missed slots and reorgs',
  },
  {
    title: 'One missed slot proves nothing',
    detail: 'Maybe the pool cheated. Maybe it just went offline.',
  },
  {
    title: 'So they looked for a pattern',
    detail: 'If a pool cheats, it should get more slots than normal',
  },
]
</script>

<template>
  <template v-if="slideId === 'mainnet'">
    <div class="slide-body s3-mainnet" data-enter>
      <ol class="s3-steps">
        <li v-for="(item, i) in mainnetSteps" :key="item.title">
          <span class="s3-step-number" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h2>{{ item.title }}</h2>
            <p>{{ item.detail }}</p>
          </div>
        </li>
      </ol>
      <div class="panel mainnet-panel" v-bind="reveal(1)">
        <h2>Here is Lido</h2>
        <div class="card-grid s3-versus">
          <div>
            <strong><AnimatedNumber :value="746" /></strong>
            <p>slots Lido got</p>
          </div>
          <div>
            <strong class="s3-expected"
              ><AnimatedNumber :value="752" prefix="≈"
            /></strong>
            <p>expected from its stake</p>
          </div>
        </div>
        <p class="s3-pill">A little less, not more</p>
        <p class="s3-luck">
          <b>p ≈ 0.61</b> → the gap can easily come from luck
        </p>
      </div>
      <p class="s3-bar" v-bind="reveal(1)">
        So there is no sign of cheating here
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'lido'">
    <div class="slide-body s3-lido" data-enter>
      <div class="s3-lede-row">
        <p class="deck-lede">
          But the authors found two special cases. In both, a reorg helped Lido.
        </p>
        <span class="s3-badge" v-bind="reveal(1)">8 vs 7, two times</span>
      </div>
      <div class="card-grid">
        <div class="panel feature-card accent-panel">
          <span class="card-label">With the reorg</span>
          <div class="s3-count">
            <strong><AnimatedNumber :value="8" /></strong>
            <p>Lido got eight slots</p>
          </div>
          <div class="lido-slots" aria-hidden="true">
            <span v-for="slot in 8" :key="slot"></span>
          </div>
        </div>
        <div class="panel feature-card" v-bind="reveal(1)">
          <span class="card-label">Without the reorg</span>
          <div class="s3-count">
            <strong><AnimatedNumber :value="7" /></strong>
            <p>it would get seven</p>
          </div>
          <div class="lido-slots" aria-hidden="true">
            <span
              v-for="slot in 8"
              :key="slot"
              :class="{ 'unfilled-slot': slot === 8 }"
            ></span>
          </div>
        </div>
      </div>
      <div class="card-grid">
        <div class="panel s3-verdict" v-bind="reveal(1)">
          <span class="s3-mark" aria-hidden="true">✓</span>
          <div>
            <h2>So the idea is real</h2>
            <p>One block can change the future schedule</p>
          </div>
        </div>
        <div class="panel s3-verdict" v-bind="reveal(2)">
          <span class="s3-mark" aria-hidden="true">?</span>
          <div>
            <h2>On purpose? We don’t know</h2>
            <p>The data shows what happened, not why</p>
          </div>
        </div>
      </div>
      <p class="s3-bar" v-bind="reveal(2)">
        Overall: no statistically significant evidence of manipulation
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'defenses'">
    <div class="slide-body s3-defenses" data-enter>
      <p class="deck-lede">
        So how can Ethereum fix this? There are two ideas.
      </p>
      <div class="card-grid">
        <div class="panel text-card">
          <span class="card-label">Idea 1</span>
          <h2>Small changes</h2>
          <ul class="s3-list">
            <li>For example, longer epochs</li>
            <li>Or stricter rules for reorgs</li>
          </ul>
          <p class="s3-result">→ This gives cheaters fewer chances</p>
        </div>
        <div class="panel text-card accent-panel" v-bind="reveal(1)">
          <span class="card-label">Idea 2</span>
          <h2>New random number</h2>
          <ul class="s3-list">
            <li>VDF = verifiable delay function</li>
            <li>The result takes a long time to compute</li>
            <li>So nobody can see it before they choose</li>
            <li><b>But it is slow and needs special hardware</b></li>
            <li class="s3-aside">
              If asked: VRF, can it scale to so many validators?
            </li>
          </ul>
        </div>
      </div>
      <p class="s3-bar" v-bind="reveal(1)">
        In short: we need randomness that is fast and hard to cheat
      </p>
    </div>
  </template>

  <template v-else-if="slideId === 'takeaway'">
    <div class="slide-body takeaway-layout s3-takeaway" data-enter>
      <p class="deck-lede">
        Back to our first question: can a pool bend the randomness?
        <em>Yes, it can.</em>
      </p>
      <div class="takeaway-grid">
        <div>
          <h2>01 Mechanism</h2>
          <p class="s3-key">A reorg changes which blocks count</p>
          <p>→ so it changes the seed</p>
        </div>
        <div>
          <h2>02 Model</h2>
          <p class="s3-key">With 30% stake: 31.45% → 32.84%</p>
          <p>→ the share of slots goes up</p>
        </div>
        <div>
          <h2>03 Mainnet</h2>
          <p class="s3-key">Two reorgs helped Lido</p>
          <p>→ but no clear proof of cheating</p>
        </div>
      </div>
      <p class="s3-bar">Thank you. We’re happy to take questions.</p>
    </div>
  </template>
</template>

<style>
/* Speaker 3 slides: the talk skeleton laid out in speaking order. */

.s3-mainnet,
.s3-lido,
.s3-defenses,
.s3-takeaway {
  display: grid;
  gap: 1.45cqw;
}

/* Closing line under each slide */
.slide .s3-bar {
  padding: 0.95cqw 2cqw;
  border-radius: 1.2cqw;
  color: var(--td-gray-1);
  background: color-mix(in srgb, var(--td-dark-brand-1) 45%, black);
  font-size: 1.6cqw;
  font-weight: 680;
}
.stage[data-theme='dark'] .slide .s3-bar {
  border: 1px solid var(--accent-stroke);
  background: var(--accent-panel);
}

/* Mainnet */
.s3-mainnet {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  column-gap: 2.6cqw;
}
.s3-mainnet .s3-bar {
  grid-column: 1 / -1;
}
.s3-steps {
  display: grid;
  align-content: center;
  gap: 1.9cqw;
  margin: 0;
  padding: 0;
  list-style: none;
}
.s3-steps li {
  display: grid;
  grid-template-columns: 3.2cqw minmax(0, 1fr);
  gap: 1.3cqw;
  align-items: start;
}
.s3-step-number {
  display: grid;
  place-items: center;
  width: 3.2cqw;
  aspect-ratio: 1;
  border-radius: 50%;
  color: var(--paper);
  background: var(--accent);
  font-size: 1.5cqw;
  font-weight: 700;
}
.s3-steps h2 {
  font-size: 1.85cqw;
}
.slide .s3-steps p {
  margin-top: 0.35cqw;
  color: var(--muted);
  font-size: 1.45cqw;
}
.s3-mainnet .mainnet-panel {
  align-content: start;
  gap: 1cqw;
}
.s3-mainnet .mainnet-panel h2 {
  font-size: 1.85cqw;
}
.s3-mainnet .s3-versus {
  gap: 2.2cqw;
}
.s3-mainnet .mainnet-panel strong {
  font-size: 5.4cqw;
}
.s3-mainnet .mainnet-panel strong.s3-expected {
  color: var(--ink);
}
.s3-mainnet .mainnet-panel .s3-pill {
  justify-self: start;
  padding: 0.4cqw 1.2cqw;
  border-radius: 999px;
  color: var(--accent);
  background: var(--accent-panel);
  font-size: 1.3cqw;
  font-weight: 700;
}
.s3-mainnet .mainnet-panel .s3-luck {
  color: var(--ink);
  font-size: 1.5cqw;
}

/* Lido */
.s3-lede-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5cqw;
}
.s3-badge {
  flex: none;
  padding: 0.45cqw 1.3cqw;
  border-radius: 999px;
  color: var(--surface);
  background: var(--accent);
  font-size: 1.35cqw;
  font-weight: 700;
}
.s3-lido .feature-card {
  gap: 0.6cqw;
  padding: 1.5cqw 2cqw;
}
.s3-count {
  display: flex;
  align-items: center;
  gap: 1.8cqw;
}
.s3-lido .feature-card .s3-count strong {
  font-size: 5.6cqw;
}
.s3-lido .feature-card.accent-panel .s3-count strong {
  color: var(--ink);
}
.s3-lido .feature-card .s3-count p {
  color: var(--ink);
  font-size: 1.85cqw;
}
.s3-verdict {
  display: flex;
  align-items: center;
  gap: 1.3cqw;
  padding: 1.1cqw 1.6cqw;
}
.s3-mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.9cqw;
  aspect-ratio: 1;
  border-radius: 50%;
  color: var(--surface);
  background: var(--accent);
  font-size: 1.5cqw;
  font-weight: 700;
}
.s3-verdict h2 {
  font-size: 1.6cqw;
}
.slide .s3-verdict p {
  margin-top: 0.25cqw;
  color: var(--muted);
  font-size: 1.3cqw;
}

/* Defenses */
.s3-defenses .text-card {
  gap: 0.6cqw;
  padding: 1.6cqw 2cqw;
}
.s3-defenses .text-card h2 {
  font-size: 2.05cqw;
}
.s3-list {
  display: grid;
  gap: 0.45cqw;
  margin: 0.3cqw 0 0;
  padding-left: 1.4cqw;
  font-size: 1.48cqw;
  line-height: 1.3;
}
.s3-list .s3-aside {
  color: var(--muted);
  font-style: italic;
}
.slide .s3-defenses .s3-result {
  margin-top: 0.6cqw;
  color: var(--accent);
  font-size: 1.6cqw;
  font-weight: 700;
}

/* Takeaway */
.slide-takeaway h1 {
  max-width: 24ch;
  font-size: 4.6cqw;
}
.s3-takeaway .deck-lede em {
  color: var(--accent);
}
.s3-takeaway .takeaway-grid > div {
  padding: 1.5cqw 1.8cqw;
  border: 1px solid var(--stroke);
  border-radius: 1.4cqw;
  background: var(--panel);
}
.s3-takeaway .takeaway-grid h2 {
  margin-bottom: 0.8cqw;
}
.slide .s3-takeaway .s3-key {
  margin-bottom: 0.6cqw;
  color: var(--ink);
  font-size: 1.85cqw;
  font-weight: 680;
  line-height: 1.25;
}
.slide .s3-takeaway .deck-lede {
  max-width: none;
}
</style>
