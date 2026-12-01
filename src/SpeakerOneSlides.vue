<script setup>
import {
  ArrowRight,
  Boxes,
  CalendarClock,
  EyeOff,
  Scale,
  ShieldCheck,
  Shuffle,
} from '@lucide/vue'
import AnimatedNumber from './AnimatedNumber.vue'

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
  step: { type: Number, default: 0 },
})
</script>

<template>
  <!-- lottery · steps: 3 -->
  <template v-if="slideId === 'lottery'">
    <div class="slide-body fill split-layout lottery-layout" data-enter>
      <div class="card-grid grow">
        <div class="panel feature-card">
          <span class="card-label">Your pool holds</span>
          <strong><AnimatedNumber :value="30" suffix="%" /></strong>
          <p>of Ethereum’s total stake</p>
          <small class="card-note">
            A successful proposal can earn rewards.
          </small>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
        <div class="panel feature-card accent-panel" v-bind="reveal(1)">
          <span class="card-label">Fair share</span>
          <strong><AnimatedNumber :value="30" prefix="≈" suffix="%" /></strong>
          <p>of proposal slots over time</p>
          <small class="card-note">About 9.6 slots per epoch, on average.</small>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
      </div>
      <div class="requirement-row">
        <div class="panel requirement" v-bind="reveal(2)">
          <div class="requirement-heading">
            <Scale class="req-icon" aria-hidden="true" />
            <strong>Fair</strong>
          </div>
          <p>More stake → more chances.</p>
        </div>
        <div class="panel requirement" v-bind="reveal(2)">
          <div class="requirement-heading">
            <EyeOff class="req-icon" aria-hidden="true" />
            <strong>Unpredictable</strong>
          </div>
          <p>Nobody knows the result too early.</p>
        </div>
        <div class="panel requirement" v-bind="reveal(2)">
          <div class="requirement-heading">
            <ShieldCheck class="req-icon" aria-hidden="true" />
            <strong>Unbiasable</strong>
          </div>
          <p>Nobody can push the result their way.</p>
        </div>
      </div>
      <div class="lottery-question" v-bind="reveal(3)">
        <span class="lottery-divider" data-sweep aria-hidden="true"></span>
        <h2 data-after-sweep>Can a staking pool influence the lottery?</h2>
      </div>
    </div>
  </template>

  <!-- slots · steps: 2 -->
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
        <div class="slots" aria-hidden="true">
          <span
            v-for="slot in 32"
            :key="slot"
            :class="{ missed: step >= 1 && slot === 16, tail: step >= 2 && slot > 28 }"
          ></span>
        </div>
        <div class="timeline-labels">
          <span>One selected proposer per slot</span>
          <span v-show="step === 1" class="missed-slot-label" v-bind="reveal(1)">Missed slot</span>
          <span v-bind="reveal(2)">Tail slots</span>
        </div>
      </div>
      <p class="slide-caption">
        More proposal slots give a pool more opportunities to earn rewards.
      </p>
    </div>
  </template>

  <!-- seed · steps: 2 -->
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

  <!-- mixing · steps: 3 -->
  <template v-else-if="slideId === 'mixing'">
    <div class="slide-body split-layout mixing-layout" data-enter>
      <p class="deck-lede mixing-definition">
        A pool can withhold <em>its own block</em> to leave its contribution out
        of the RANDAO mix.
      </p>
      <div class="panel mixing-tail">
        <div>
          <h2>Why tail slots matter</h2>
          <p>
            Near the end of an epoch, most contributions are already known, so
            it’s easier to see how leaving one out could affect the seed.
          </p>
        </div>
        <div class="mixing-timeline" aria-hidden="true">
          <div class="mixing-slots">
            <span v-for="slot in 32" :key="slot" :class="{ tail: slot > 28 }"></span>
          </div>
          <div class="mixing-timeline-labels">
            <span>One epoch</span><span>Tail slots</span>
          </div>
        </div>
      </div>
      <div class="card-grid">
        <div class="panel feature-card" v-bind="reveal(1)">
          <span class="card-label">Publish now</span><strong>+1</strong>
          <p>One block reward now</p>
        </div>
        <div class="panel feature-card accent-panel" v-bind="reveal(2)">
          <span class="card-label">Withhold</span><strong>+2</strong>
          <p>Two extra proposal opportunities later <em>in this example</em></p>
        </div>
      </div>
      <p class="slide-caption mixing-takeaway" v-bind="reveal(3)">
        A different seed can also give the pool a worse schedule.
      </p>
    </div>
  </template>

</template>


<style scoped>
.mixing-layout {
  gap: 1.5cqw;
}

.mixing-layout .mixing-definition {
  max-width: none;
}

.mixing-tail {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 24cqw;
  align-items: center;
  gap: 2cqw;
  padding: 1.3cqw 1.65cqw;
}

.mixing-tail h2 {
  color: var(--ink);
  font-size: 1.65cqw;
}

.mixing-tail p {
  margin-top: 0.35cqw;
  color: var(--muted);
  font-size: 1.45cqw;
  line-height: 1.4;
}

.mixing-slots {
  display: grid;
  grid-template-columns: repeat(32, minmax(0, 1fr));
  gap: 0.16cqw;
}

.mixing-slots span {
  height: 1.6cqw;
  border-radius: 0.12cqw;
  background: var(--stroke);
}

.mixing-slots .tail {
  background: var(--accent);
}

.mixing-timeline-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 0.34cqw;
  color: var(--muted);
  font-size: 1.12cqw;
}

.mixing-timeline-labels span:last-child {
  color: var(--accent);
}

.mixing-layout .feature-card {
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 0.7cqw 1.5cqw;
  padding: 1.55cqw 1.65cqw;
}

.mixing-layout .card-label {
  grid-column: 1 / -1;
  color: var(--ink);
  font-size: 1.55cqw;
}

.mixing-layout .feature-card strong {
  font-size: 6.25cqw;
}

.mixing-layout .feature-card p {
  font-size: 1.55cqw;
  line-height: 1.35;
}

.mixing-takeaway {
  padding-top: 0.9cqw;
  border-top: 1px solid var(--stroke);
}

.slots span {
  transition: background-color 280ms ease;
}

.slots .missed {
  background: transparent;
  outline: 0.14cqw dashed var(--muted);
  outline-offset: -0.14cqw;
}

.timeline-labels {
  position: relative;
}

.missed-slot-label {
  position: absolute;
  inset-inline: 0;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .slots span {
    transition: none;
  }
}

/* Lottery */
.card-note {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.78rem;
  line-height: 1.3;
  opacity: 0.8;
}
.requirement-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
}
.requirement {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
  padding: 0.6rem 0.8rem;
}
.requirement-heading {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.requirement strong {
  font-size: 1rem;
}
.requirement p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.3;
  opacity: 0.85;
}
.req-icon {
  flex-shrink: 0;
  width: 1.1rem;
  height: 1.1rem;
  opacity: 0.85;
}

/* ===== Fill the slide height and scale text with the screen ===== */
.fill {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: clamp(0.5rem, 1.3vh, 0.9rem);
  min-height: 46vh;
}
.grow {
  flex: 1 1 auto;
}
.fill .card-note,
.fill .requirement p {
  font-size: clamp(0.84rem, 1.8vh, 1.05rem);
  line-height: 1.45;
}
.fill .requirement strong { font-size: clamp(1rem, 2.1vh, 1.25rem); }
.fill .requirement { padding: clamp(0.5rem, 1.4vh, 0.85rem) 0.9rem; }
.fill .req-icon { width: clamp(1.1rem, 2.4vh, 1.5rem); height: clamp(1.1rem, 2.4vh, 1.5rem); }

@media (max-height: 760px) {
  .card-note { display: none; }
  .fill { min-height: 0; }
}
</style>
