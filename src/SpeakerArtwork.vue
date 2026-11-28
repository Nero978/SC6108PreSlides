<script setup>
defineProps({
  motif: { type: String, required: true },
})

const barHeights = [30, 54, 45, 75, 62, 100]
</script>

<template>
  <div class="speaker-art" :class="'speaker-art--' + motif" aria-hidden="true">
    <template v-if="motif === 'orbit'">
      <span class="orbit-track"></span>
      <span class="orbit-track orbit-track--tilted"></span>
      <span class="art-orbit-core"></span>
      <span class="art-orbit-satellite"></span>
    </template>
    <template v-else-if="motif === 'branch'">
      <span class="branch-stem"></span>
      <span class="branch-lines"></span>
      <span class="branch-node branch-node--parent"></span>
      <span class="branch-node branch-node--upper"></span>
      <span class="branch-node branch-node--lower"></span>
    </template>
    <div v-else class="art-bars">
      <span
        v-for="height in barHeights"
        :key="height"
        :style="{ height: height + '%' }"
      ></span>
    </div>
  </div>
</template>

<style scoped>
.speaker-art {
  position: relative;
  width: 13.2cqw;
  height: 8.6cqw;
  margin-bottom: 2.2cqw;
  border: 1px solid var(--accent-stroke);
  border-radius: 1.55cqw;
  background:
    radial-gradient(ellipse at 70% 0%, var(--accent-panel), transparent 82%),
    var(--panel);
}

.orbit-track {
  position: absolute;
  inset: 24% 20%;
  transform: rotate(-31deg);
  border: 1px solid var(--accent);
  border-radius: 50%;
}

.orbit-track--tilted {
  transform: rotate(31deg);
  border-color: var(--accent-stroke);
}

.art-orbit-core,
.art-orbit-satellite {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.95cqw;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 1cqw var(--accent-stroke);
}

.art-orbit-satellite {
  top: 30%;
  left: 76%;
  width: 0.5cqw;
}

.branch-stem {
  position: absolute;
  top: 50%;
  left: 28%;
  width: 19%;
  height: 1px;
  background: var(--accent);
}

.branch-lines {
  position: absolute;
  inset: 30% 25% 30% 47%;
  border: 1px solid var(--accent);
  border-right: 0;
  border-radius: 0.65cqw 0 0 0.65cqw;
}

.branch-node {
  position: absolute;
  left: 75%;
  width: 1.4cqw;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border: 1px solid var(--accent);
  border-radius: 0.32cqw;
  background: var(--accent-panel);
}

.branch-node--parent {
  top: 50%;
  left: 27%;
}

.branch-node--upper {
  top: 30%;
  background: var(--accent);
}

.branch-node--lower {
  top: 70%;
}

.art-bars {
  position: absolute;
  inset: 20% 18% 21%;
  display: flex;
  align-items: flex-end;
  gap: 0.5cqw;
  border-bottom: 1px solid var(--accent-stroke);
}

.art-bars span {
  flex: 1;
  border-radius: 0.22cqw 0.22cqw 0 0;
  background: linear-gradient(var(--accent), var(--accent-stroke));
}
</style>
