<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  decimals: { type: Number, default: 0 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
})

const digitsPerTurn = 10
const reelDigits = Array.from(
  { length: digitsPerTurn * 2 },
  (_, index) => index % digitsPerTurn,
)
const slidePercent = 100 / reelDigits.length
const formatted = computed(
  () => props.prefix + props.value.toFixed(props.decimals) + props.suffix,
)
const characters = computed(() =>
  [...formatted.value].map((text) => ({
    text,
    digit: /^\d$/.test(text) ? Number(text) : null,
  })),
)
</script>

<template>
  <span class="animated-number">
    <span class="number-display" aria-hidden="true">
      <template v-for="({ text, digit }, index) in characters" :key="index">
        <span v-if="digit === null">{{ text }}</span>
        <span v-else class="number-reel">
          <span
            class="number-reel-track"
            :style="{ '--resting-offset': -digit * slidePercent + '%' }"
            :data-reel-end="-(digitsPerTurn + digit) * slidePercent"
          >
            <span v-for="(reelDigit, position) in reelDigits" :key="position">{{
              reelDigit
            }}</span>
          </span>
        </span>
      </template>
    </span>
    <span class="sr-only">{{ formatted }}</span>
  </span>
</template>

<style scoped>
.animated-number {
  display: inline-block;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.number-display {
  display: inline-flex;
  align-items: flex-end;
  line-height: 1.05;
}
.number-reel {
  display: inline-block;
  height: 1.05em;
  width: 1ch;
  overflow: hidden;
}
.number-reel-track {
  display: block;
  transform: translateY(var(--resting-offset));
}
.number-reel-track > span {
  display: block;
  height: 1.05em;
  line-height: 1.05;
}
</style>
