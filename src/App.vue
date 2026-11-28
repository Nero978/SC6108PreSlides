<script setup>
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize,
  Minimize,
  NotebookText,
  X,
} from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SlideContent from './SlideContent.vue'
import { createSlideMotion, startCoverIdle } from './slide-motion.js'
import { slides, speakers } from './slides.js'
import { notes, questions } from './speaker-notes.js'

function indexFromHash() {
  return slides.findIndex((item) => item.id === window.location.hash.slice(1))
}

const index = ref(Math.max(0, indexFromHash()))
const step = ref(0)
const slide = computed(() => slides[index.value])
const currentNotes = computed(() => notes[slide.value.id])
const currentSpeaker = computed(
  () =>
    slides.slice(0, index.value + 1).findLast((item) => item.speaker)
      ?.speaker ?? speakers[0],
)
const stage = ref(null)
const deck = ref(null)
const dialog = ref(null)
const panel = ref('')
const fullscreen = ref(false)
const status = ref('')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let animation
let coverIdle

function jumpTo(nextIndex, complete = false) {
  index.value = Math.min(Math.max(nextIndex, 0), slides.length - 1)
  step.value = complete ? slide.value.steps : 0
  const hash = '#' + slide.value.id
  if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
}

function move(direction) {
  const nextStep = step.value + direction
  if (nextStep >= 0 && nextStep <= slide.value.steps) {
    step.value = nextStep
  } else if (
    index.value + direction >= 0 &&
    index.value + direction < slides.length
  ) {
    jumpTo(index.value + direction, direction < 0)
  }
}

function jumpToFigure(id) {
  jumpTo(
    slides.findIndex((item) => item.id === id),
    true,
  )
}

function onHashChange() {
  const nextIndex = indexFromHash()
  if (nextIndex >= 0) jumpTo(nextIndex)
}

function openPanel(name) {
  panel.value = name
  dialog.value.showModal()
  dialog.value.scrollTop = 0
}

function onPanelClose() {
  if (!dialog.value.open) panel.value = ''
}

function selectSlide(nextIndex) {
  jumpTo(nextIndex)
  dialog.value.close()
}

function moveNotes(direction) {
  jumpTo(index.value + direction)
  dialog.value.scrollTop = 0
}

async function toggleFullscreen() {
  status.value = ''
  try {
    if (document.fullscreenElement === deck.value) {
      await document.exitFullscreen()
    } else {
      await deck.value.requestFullscreen()
    }
  } catch {
    status.value = 'Fullscreen is unavailable in this browser view.'
  }
}

function onFullscreenChange() {
  fullscreen.value = document.fullscreenElement === deck.value
}

function onKeydown(event) {
  if (dialog.value.open || event.altKey || event.ctrlKey || event.metaKey)
    return
  const key = event.key.toLowerCase()
  if (
    key === ' ' &&
    event.target instanceof HTMLElement &&
    event.target.closest('button, a')
  )
    return

  const commands = {
    arrowright: () => move(1),
    arrowleft: () => move(-1),
    pagedown: () => move(1),
    pageup: () => move(-1),
    ' ': () => move(1),
    home: () => jumpTo(0),
    end: () => jumpTo(slides.length - 1),
    o: () => openPanel('overview'),
    n: () => openPanel('notes'),
    f: toggleFullscreen,
  }
  if (!Object.hasOwn(commands, key)) return
  event.preventDefault()
  if (!event.repeat) commands[key]()
}

function animateSlide(entering, lastStep = 0) {
  coverIdle?.revert()
  coverIdle = undefined
  // Keep earlier reveals stable when advancing another reveal on the same slide.
  if (animation) {
    animation.eventCallback('onComplete', null).progress(1).kill()
    animation = undefined
  }
  if (reducedMotion.matches) return

  animation = createSlideMotion(
    stage.value,
    slide.value.id,
    entering,
    step.value,
    lastStep,
  )
  if (entering && slide.value.id === 'cover') {
    animation.eventCallback('onComplete', () => {
      coverIdle = startCoverIdle(stage.value)
    })
  }
}

function onMotionPreferenceChange() {
  if (reducedMotion.matches) {
    animateSlide(false, step.value)
  } else if (slide.value.id === 'cover') {
    coverIdle = startCoverIdle(stage.value)
  }
}

watch(
  [index, step],
  ([nextIndex, nextStep], [lastIndex, lastStep]) => {
    animateSlide(
      nextIndex !== lastIndex,
      nextStep > lastStep ? lastStep : nextStep,
    )
  },
  { flush: 'post' },
)

onMounted(() => {
  animateSlide(true)
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('hashchange', onHashChange)
  document.addEventListener('fullscreenchange', onFullscreenChange)
  reducedMotion.addEventListener('change', onMotionPreferenceChange)
})

onBeforeUnmount(() => {
  animation?.kill()
  coverIdle?.revert()
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('hashchange', onHashChange)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  reducedMotion.removeEventListener('change', onMotionPreferenceChange)
})
</script>

<template>
  <div ref="deck" class="deck">
    <main class="stage-frame" aria-label="Forking the RANDAO presentation">
      <div ref="stage" class="stage" :data-theme="slide.theme || 'light'">
        <article
          :key="slide.id"
          class="slide"
          :class="'slide-' + slide.id"
          :data-step="step"
          aria-roledescription="slide"
          :aria-label="slide.title"
        >
          <SlideContent
            :slide="slide"
            :step="step"
            :speaker-number="currentSpeaker.number"
            @jump="jumpToFigure"
          />
        </article>
      </div>
    </main>

    <nav class="toolbar" aria-label="Presentation controls">
      <div class="control-group">
        <button
          type="button"
          title="Slide overview (O)"
          @click="openPanel('overview')"
        >
          <LayoutGrid /> Overview
        </button>
        <button
          type="button"
          title="Speaker notes (N)"
          @click="openPanel('notes')"
        >
          <NotebookText /> Notes
        </button>
      </div>
      <div class="control-group pagination">
        <button
          type="button"
          aria-label="Previous step or slide"
          title="Previous (←)"
          :disabled="index === 0 && step === 0"
          @click="move(-1)"
        >
          <ChevronLeft />
        </button>
        <span class="position" aria-live="polite" aria-atomic="true">
          <span class="sr-only">Slide </span>{{ index + 1 }} /
          {{ slides.length }}
          <span
            v-if="slide.steps"
            class="build-position"
            :aria-label="'Build ' + step + ' of ' + slide.steps"
          >
            <span
              v-for="i in slide.steps"
              :key="i"
              :class="{ filled: i <= step }"
            ></span>
          </span>
        </span>
        <button
          type="button"
          aria-label="Next step or slide"
          title="Next (→ or Space)"
          :disabled="index === slides.length - 1"
          @click="move(1)"
        >
          <ChevronRight />
        </button>
      </div>
      <div class="control-group right-controls">
        <button
          type="button"
          title="Toggle fullscreen (F)"
          :aria-pressed="fullscreen"
          @click="toggleFullscreen"
        >
          <Minimize v-if="fullscreen" />
          <Maximize v-else />
          {{ fullscreen ? 'Exit fullscreen' : 'Fullscreen' }}
        </button>
      </div>
    </nav>

    <p v-if="status" class="notice" role="status">{{ status }}</p>

    <dialog
      ref="dialog"
      class="overlay"
      aria-labelledby="overlay-title"
      @close="onPanelClose"
    >
      <header class="overlay-header">
        <div class="overlay-heading">
          <h2 id="overlay-title">
            {{ panel === 'overview' ? 'Slide overview' : 'Speaker notes' }}
          </h2>
          <button
            type="button"
            aria-label="Close panel"
            @click="dialog.close()"
          >
            <X />
          </button>
        </div>
        <nav
          v-if="panel === 'notes'"
          class="notes-pagination"
          aria-label="Navigate slides from notes"
        >
          <button
            type="button"
            :disabled="index === 0"
            aria-label="Previous slide"
            @click="moveNotes(-1)"
          >
            <ChevronLeft /> Previous
          </button>
          <span class="position" aria-live="polite" aria-atomic="true">
            <span class="sr-only">Slide </span>{{ index + 1 }} /
            {{ slides.length }}
          </span>
          <button
            type="button"
            :disabled="index === slides.length - 1"
            aria-label="Next slide"
            @click="moveNotes(1)"
          >
            Next <ChevronRight />
          </button>
        </nav>
      </header>
      <div v-if="panel === 'overview'" class="overview-grid">
        <button
          v-for="(item, i) in slides"
          :key="item.id"
          type="button"
          :aria-current="index === i ? 'page' : undefined"
          @click="selectSlide(i)"
        >
          <span>{{ i + 1 }} · {{ item.section }}</span
          ><strong>{{ item.title }}</strong>
        </button>
      </div>
      <div v-else-if="panel === 'notes'" class="speaker-notes">
        <template v-if="slide.id !== 'qa'">
          <p class="notes-meta">
            {{ currentSpeaker.name }}
            <template v-if="currentNotes?.timing">
              · {{ currentNotes.timing }}</template
            >
          </p>
          <h3>{{ slide.title }}</h3>
          <p
            v-for="(paragraph, i) in currentNotes?.paragraphs"
            :key="i"
            :class="{ 'stage-direction': paragraph.startsWith('[') }"
          >
            {{ paragraph }}
          </p>
        </template>
        <template v-else>
          <p class="notes-meta">All speakers · 30:00–40:00</p>
          <details v-for="item in questions" :key="item.question">
            <summary>
              {{ speakers[item.speaker - 1].name }} · {{ item.question }}
            </summary>
            <p>{{ item.answer }}</p>
          </details>
        </template>
      </div>
    </dialog>
  </div>
</template>
