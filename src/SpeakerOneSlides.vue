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
import figure2 from './randao_figures/paper-figure-2-block-states.png'
import figure3 from './randao_figures/paper-figure-3-selfish-mixing.png'

defineProps({
  slideId: { type: String, required: true },
  reveal: { type: Function, required: true },
})
</script>

<template>
  <!-- lottery · steps: 2 -->
  <template v-if="slideId === 'lottery'">
    <div class="slide-body fill split-layout lottery-layout" data-enter>
      <div class="card-grid grow lottery-cards">
        <div class="panel feature-card">
          <span class="card-label">Your pool holds</span>
          <strong><AnimatedNumber :value="30" suffix="%" /></strong>
          <p>of Ethereum’s total stake</p>
          <small class="card-note">
            Each block brings money: a block reward, fees, and sometimes MEV.
          </small>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
        <div class="panel feature-card accent-panel" v-bind="reveal(1)">
          <span class="card-label">Fair share</span>
          <strong><AnimatedNumber :value="30" prefix="≈" suffix="%" /></strong>
          <p>of the blocks over time</p>
          <small class="card-note">About 9.6 blocks in every 32 slots.</small>
          <div class="lottery-share" aria-hidden="true">
            <span data-sweep></span>
          </div>
        </div>
      </div>
      <div class="requirement-row" v-bind="reveal(2)">
        <div class="panel requirement">
          <Scale class="req-icon" />
          <strong>Fair</strong>
          <p>More stake → more chances.</p>
        </div>
        <div class="panel requirement">
          <EyeOff class="req-icon" />
          <strong>Unpredictable</strong>
          <p>Nobody knows the result too early.</p>
        </div>
        <div class="panel requirement">
          <ShieldCheck class="req-icon" />
          <strong>Unbiasable</strong>
          <p>Nobody can push the result their way.</p>
        </div>
      </div>
      <div class="lottery-question" v-bind="reveal(2)">
        <span class="lottery-divider" data-sweep aria-hidden="true"></span>
        <h2 data-after-sweep>Can a staking pool influence the lottery?</h2>
      </div>
    </div>
  </template>

  <!-- slots · steps: 0 -->
  <template v-else-if="slideId === 'slots'">
    <div class="slide-body fill slot-layout" data-enter>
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
          <span>384 s ≈ 6.4 minutes · 225 epochs per day</span>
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
      <ul class="panel read-list grow">
        <li>Ethereum uses <b>proof of stake</b>. Time is cut into <b>slots</b> of 12 seconds.</li>
        <li>In each slot, only <b>one validator</b> can make a block. This validator is the <b>proposer</b>.</li>
        <li>The block must be published in the <b>first ~4 seconds</b>. If not, the slot is <b>missed</b>.</li>
        <li>Missed slots often happen by accident, for example when a computer goes offline. So a missed slot <b>looks normal</b>.</li>
      </ul>
    </div>
  </template>

  <!-- slots-tail · steps: 0 -->
  <template v-else-if="slideId === 'slots-tail'">
    <div class="slide-body fill split-layout" data-enter>
      <div class="two-col grow">
        <div class="panel big-card">
          <span class="card-label">A 30% pool, one epoch</span>
          <strong>≈ 9.6 slots</strong>
          <p>A staking pool runs many validators, so its slots add up.</p>
          <p>On average it gets about 9.6 of the 32 slots. Some epochs more, some fewer.</p>
          <p><b>More slots = more rewards.</b></p>
        </div>
        <div class="panel big-card accent-panel">
          <span class="card-label">A 30% pool owns the last …</span>
          <table class="mini-table big">
            <thead>
              <tr><th></th><th>chance</th><th>per day</th></tr>
            </thead>
            <tbody>
              <tr><td>1 slot</td><td>30%</td><td>≈ 67 times</td></tr>
              <tr><td>2 slots</td><td>9%</td><td>≈ 20 times</td></tr>
              <tr><td>3 slots</td><td>2.7%</td><td>≈ 6 times</td></tr>
            </tbody>
          </table>
          <p>The last slots of an epoch are the <b>tail slots</b>. Please remember them.</p>
        </div>
      </div>
      <p class="panel takeaway-line">
        Ethereum uses a <b>random seed</b> to decide who gets each slot.
        If the seed changes, the schedule changes. <b>Where does the seed come from?</b>
      </p>
    </div>
  </template>

  <!-- seed · steps: 0 -->
  <template v-else-if="slideId === 'seed'">
    <div class="slide-body fill seed-layout seed-compact" data-enter>
      <div
        class="process"
        aria-label="Blocks provide reveals, which are mixed and used for later proposer selection"
      >
        <div class="panel process-card">
          <h2 class="process-title"><Boxes /> RANDAO reveal</h2>
          <div class="block-list" aria-label="Example blocks A, B and C">
            <span>A</span><span>B</span><span>C</span>
          </div>
          <p>Every block has one reveal: a signature on the epoch number.</p>
        </div>
        <ArrowRight class="arrow" />
        <div class="panel process-card">
          <h2 class="process-title"><Shuffle /> RANDAO mix</h2>
          <strong class="process-symbol">⊕</strong>
          <p>Hash each reveal and combine them with XOR.</p>
        </div>
        <ArrowRight class="arrow" />
        <div class="panel process-card accent-panel">
          <h2 class="process-title"><CalendarClock /> Future proposers</h2>
          <strong class="process-symbol">e + 2</strong>
          <p>The mix from epoch <i>e</i> picks the proposers of epoch <i>e</i> + 2.</p>
        </div>
      </div>
      <ul class="panel read-list grow">
        <li>Think of the reveal as a <b>slip of paper</b> inside the block.</li>
        <li><b>Secret:</b> nobody can see it before the block is published, because nobody else has the private key.</li>
        <li><b>Fixed:</b> same validator + same epoch → same slip. The proposer cannot try again for a better number.</li>
        <li><b>XOR is one big pot:</b> if even one slip is random, nobody can guess the result.</li>
      </ul>
    </div>
  </template>

  <!-- seed-count · steps: 1 -->
  <template v-else-if="slideId === 'seed-count'">
    <div class="slide-body fill split-layout" data-enter>
      <div class="seed-bottom grow">
        <figure class="paper-figure panel">
          <img :src="figure2" alt="Paper Figure 2: four block states in RANDAO manipulation" />
          <figcaption>Paper Figure 2 · Four block states</figcaption>
        </figure>
        <ul class="panel read-list">
          <li>Only blocks on the <b>main chain</b> count.</li>
          <li><b>H</b> = normal block. <b>P</b> = secret block, shown later. → <b>count</b></li>
          <li><b>R</b> = removed from the chain. <b>M</b> = missed slot. → <b>do not count</b></li>
          <li>A missed block adds <b>zero</b> to the mix.</li>
        </ul>
      </div>
      <div class="seed-side" v-bind="reveal(1)">
        <div class="compare-row">
          <div class="panel comparison-line">
            <span>B included</span><strong>A ⊕ B ⊕ C</strong><span>→ Seed 1</span>
          </div>
          <div class="panel comparison-line">
            <span>B missing</span><strong>A ⊕ C</strong><span>→ Seed 2</span>
          </div>
        </div>
        <p class="panel takeaway-line">
          A different seed means a different schedule.
          A proposer <b>cannot change</b> its slip, but it <b>can decide</b> if the slip is counted.
        </p>
      </div>
    </div>
  </template>

  <!-- mixing · steps: 2 -->
  <template v-else-if="slideId === 'mixing'">
    <div class="slide-body fill split-layout mix-compact" data-enter>
      <p class="deck-lede">
        A pool can withhold <em>its own block</em> and leave its reveal out of
        the mix.
      </p>
      <div class="mix-grid grow">
        <div class="mix-left">
          <ol class="panel story">
            <li><b>1</b><span>Everyone puts one slip into the box, one by one.</span></li>
            <li><b>2</b><span>You go last, so you have already seen all other slips.</span></li>
            <li><b>3</b><span>You compare “with my slip” and “without my slip”, then pick the better one.</span></li>
          </ol>
          <div class="card-grid mix-cards">
            <div class="panel feature-card">
              <span class="card-label">Publish now</span><strong>+1</strong>
              <p>One block reward now</p>
            </div>
            <div class="panel feature-card accent-panel" v-bind="reveal(1)">
              <span class="card-label">Withhold</span><strong>+2</strong>
              <p>Lose 1 now, but get 2 extra slots later</p>
            </div>
          </div>
        </div>
        <div class="mix-figure">
          <figure class="paper-figure panel">
            <img :src="figure3" alt="Paper Figure 3: decision tree for selfish mixing" />
            <figcaption>
              Paper Figure 3 · The pool owns the last two slots (30 and 31)
            </figcaption>
          </figure>
          <ul class="panel read-list">
            <li>Each tail slot: publish or not → two slots give <b>4 choices</b>.</li>
            <li>The pool computes all 4 seeds and picks the one with the most future slots.</li>
            <li>With <b>t</b> tail slots there are <b>2<sup>t</sup></b> choices: 2, 4, 8 … That is why tail slots matter.</li>
          </ul>
        </div>
      </div>
      <p class="takeaway-line panel" v-bind="reveal(2)">
        One block lost now, two slots gained later → <b>withholding wins</b>.
        This is <b>selfish mixing</b>.
      </p>
    </div>
  </template>

  <!-- mixing-impact · steps: 1 -->
  <template v-else-if="slideId === 'mixing-impact'">
    <div class="slide-body fill split-layout mix-compact" data-enter>
      <p class="deck-lede">
        The gain is small, but it is real, everyone pays for it, and it is hard to prove.
      </p>
      <div class="impact-grid grow">
        <div class="panel impact-card">
          <span class="card-label">Gain (earlier work)</span>
          <strong>20% → 20.68%</strong>
          <p>A pool with 20% of the stake can get about 20.7% of the slots.</p>
          <p>Small, but it is steady, real money.</p>
        </div>
        <div class="panel impact-card">
          <span class="card-label">Cost for everyone</span>
          <strong>≈ 1 in 340</strong>
          <p>About one in every 340 slots is missed.</p>
          <p>The chain makes fewer blocks for all users.</p>
        </div>
        <div class="panel impact-card accent-panel">
          <span class="card-label">Hard to prove</span>
          <strong>Accident or choice?</strong>
          <p>A kept block is never shown, so nobody can check the other seed.</p>
          <p>From outside, it looks like an offline node.</p>
        </div>
      </div>
      <div class="panel next-panel" v-bind="reveal(1)">
        <span class="card-label">This paper’s new question</span>
        <p>
          So far, the pool only kept <b>its own</b> slip. What if the attacker
          removes <b>someone else’s</b> block, after it was already published?
          Then the attacker controls more slips, and users lose a block they
          already saw.
        </p>
        <strong>→ The RANDAO forking attack</strong>
      </div>
    </div>
  </template>
</template>


<style scoped>
.paper-figure {
  margin: 0;
  padding: 0.55rem 0.7rem 0.45rem;
  background: rgba(255, 255, 255, 0.96);
  color: #171717;
  border-radius: 0.75rem;
  overflow: hidden;
}
.paper-figure img {
  display: block;
  width: 100%;
  max-height: 175px;
  object-fit: contain;
}
.paper-figure figcaption {
  margin-top: 0.25rem;
  font-size: 0.68rem;
  line-height: 1.25;
  color: #333;
  text-align: center;
}

/* Shared: readable sentence list */
.read-list {
  margin: 0;
  padding: 0.65rem 0.95rem 0.65rem 1.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.92rem;
  line-height: 1.4;
}
.takeaway-line {
  margin: 0;
  padding: 0.6rem 0.95rem;
  font-size: 0.95rem;
  line-height: 1.4;
  text-align: center;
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
  width: 1.1rem;
  height: 1.1rem;
  opacity: 0.85;
}

/* Tail slots */
.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
}
.big-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1.05rem;
}
.big-card strong {
  font-size: 2rem;
  line-height: 1.1;
}
.big-card p {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.4;
}
.mini-table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
.mini-table.big {
  font-size: 0.95rem;
}
.mini-table th {
  font-size: 0.72rem;
  font-weight: 600;
  text-align: right;
  opacity: 0.65;
}
.mini-table td {
  padding: 0.15rem 0.25rem;
}
.mini-table td:nth-child(2) {
  font-weight: 700;
  text-align: right;
}
.mini-table td:nth-child(3) {
  text-align: right;
  opacity: 0.75;
}

/* Seed */
.seed-compact {
  gap: 0.7rem;
}
.seed-compact .process-card p {
  margin: 0.2rem 0 0;
  font-size: 0.88rem;
  line-height: 1.35;
}

/* Seed-count */
.seed-bottom {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 0.8rem;
  align-items: start;
}
.seed-bottom .paper-figure img {
  max-height: 170px;
}
.seed-side {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.compare-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
}

/* Mixing */
.mix-compact {
  gap: 0.6rem;
}
.mix-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 0.75rem;
  align-items: start;
}
.mix-left,
.mix-figure {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.story {
  margin: 0;
  padding: 0.6rem 0.85rem;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.88rem;
  line-height: 1.35;
}
.story li {
  display: flex;
  gap: 0.5rem;
}
.story b {
  flex: none;
  width: 1rem;
  opacity: 0.6;
}
.mix-cards .feature-card {
  padding: 0.6rem 0.85rem;
}
.mix-cards .feature-card strong {
  font-size: 2.2rem;
  line-height: 1.1;
}
.mix-cards .feature-card p {
  margin: 0.1rem 0 0;
  font-size: 0.84rem;
  line-height: 1.3;
}
.mix-figure .paper-figure img {
  max-height: 140px;
}
.mix-figure .read-list {
  font-size: 0.86rem;
}

/* Mixing impact */
.impact-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
}
.impact-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.85rem 1rem;
}
.impact-card strong {
  font-size: 1.5rem;
  line-height: 1.15;
}
.impact-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
  opacity: 0.85;
}
.next-panel {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.8rem 1rem;
}
.next-panel p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.45;
}
.next-panel strong {
  font-size: 1.05rem;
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
.fill .read-list {
  font-size: clamp(0.88rem, 1.95vh, 1.12rem);
  gap: clamp(0.3rem, 1vh, 0.6rem);
  padding: clamp(0.55rem, 1.4vh, 0.9rem) 1rem clamp(0.55rem, 1.4vh, 0.9rem) 2rem;
}
.fill .read-list.grow {
  justify-content: space-evenly;
}
.fill .takeaway-line {
  font-size: clamp(0.9rem, 1.95vh, 1.12rem);
  padding: clamp(0.5rem, 1.2vh, 0.8rem) 1rem;
}
.fill .card-note,
.fill .requirement p,
.fill .big-card p,
.fill .impact-card p,
.fill .next-panel p,
.fill .story,
.fill .mix-cards .feature-card p,
.fill .seed-compact .process-card p,
.fill.seed-compact .process-card p {
  font-size: clamp(0.84rem, 1.8vh, 1.05rem);
  line-height: 1.45;
}
.fill .requirement strong { font-size: clamp(1rem, 2.1vh, 1.25rem); }
.fill .requirement { padding: clamp(0.5rem, 1.4vh, 0.85rem) 0.9rem; }
.fill .req-icon { width: clamp(1.1rem, 2.4vh, 1.5rem); height: clamp(1.1rem, 2.4vh, 1.5rem); }

/* cards stretch to the full height of their row */
.two-col, .impact-grid, .mix-grid, .seed-bottom { align-items: stretch; }
.fill .big-card,
.fill .impact-card {
  justify-content: center;
  gap: clamp(0.3rem, 1vh, 0.6rem);
  padding: clamp(0.7rem, 1.8vh, 1.1rem) 1.1rem;
}
.fill .big-card strong { font-size: clamp(1.8rem, 4.4vh, 2.6rem); }
.fill .impact-card strong { font-size: clamp(1.4rem, 3.4vh, 2rem); }
.fill .mini-table.big { font-size: clamp(0.9rem, 2vh, 1.15rem); }
.fill .mini-table td { padding: clamp(0.12rem, 0.5vh, 0.3rem) 0.3rem; }
.fill .next-panel { padding: clamp(0.65rem, 1.6vh, 1rem) 1.1rem; }
.fill .next-panel strong { font-size: clamp(1rem, 2.2vh, 1.3rem); }

/* lottery cards */
.lottery-cards .feature-card { justify-content: center; }

/* mixing: left column fills, figure scales with height */
.mix-left .mix-cards { flex: 1 1 auto; }
.mix-cards .feature-card { justify-content: center; }
.fill .mix-cards .feature-card strong { font-size: clamp(2rem, 4.6vh, 2.8rem); }
.fill .story { padding: clamp(0.5rem, 1.4vh, 0.85rem) 0.9rem; gap: clamp(0.25rem, 0.8vh, 0.5rem); }
.mix-figure .read-list { flex: 1 1 auto; }
.fill .mix-figure .paper-figure img { max-height: 22vh; }

/* seed + seed-count */
.fill .seed-bottom .paper-figure { display: flex; flex-direction: column; justify-content: center; }
.fill .seed-bottom .paper-figure img { max-height: 30vh; }
.fill .seed-bottom .read-list { justify-content: space-evenly; }
.fill.seed-compact .process-card { padding: clamp(0.55rem, 1.5vh, 0.9rem) 0.9rem; }

@media (max-height: 760px) {
  .paper-figure { padding: 0.35rem 0.55rem; }
  .paper-figure img { max-height: 135px; }
  .mix-figure .paper-figure img { max-height: 115px; }
  .read-list, .story { font-size: 0.8rem; gap: 0.2rem; }
  .read-list { padding-top: 0.45rem; padding-bottom: 0.45rem; }
  .big-card p, .impact-card p { font-size: 0.82rem; }
  .card-note { display: none; }
  .fill { min-height: 0; }
}
</style>
