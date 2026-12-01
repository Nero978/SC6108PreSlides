import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

const finish = 'opacity,transform,transformOrigin,clipPath'

function motion(timeline, targets, from, to, at) {
  if (!targets.length) return
  timeline.fromTo(targets, from, { clearProps: finish, ...to }, at)
}

function revealCoverTitle(timeline, stage) {
  const [introLine, accentLine] = stage.querySelectorAll('.cover-title-line')
  const options = {
    type: 'words,chars',
    tag: 'span',
    charsClass: 'cover-title-char',
    aria: 'none',
  }
  const intro = SplitText.create(introLine, options)
  const accent = SplitText.create(accentLine, options)
  accent.chars.forEach((letter, index) => {
    letter.style.setProperty(
      '--letter-accent',
      (index * 100) / (accent.chars.length - 1) + '%',
    )
  })

  motion(
    timeline,
    intro.chars,
    { yPercent: 68, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.49,
      stagger: 0.028,
    },
    0.13,
  )
  motion(
    timeline,
    accent.chars,
    { yPercent: 85, opacity: 0, scale: 0.88 },
    {
      yPercent: 0,
      opacity: 1,
      scale: 1,
      duration: 0.54,
      stagger: { amount: 0.17, from: 'center' },
      ease: 'power4.out',
    },
    0.23,
  )

  timeline.call(
    () => {
      intro.revert()
      accent.revert()
    },
    [],
    0.96,
  )
}

export function startCoverIdle(stage) {
  const paths = stage.querySelectorAll('.orbit-path')
  const core = stage.querySelector('.orbit-core')
  return gsap.context(() => {
    paths.forEach((path, index) => {
      gsap.to(path, {
        rotation: index === 1 ? -360 : 360,
        duration: [17, 24, 13][index],
        ease: 'none',
        repeat: -1,
      })
    })
    gsap.to(core, {
      scale: 1.035,
      duration: 2.8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  }, stage)
}

function animateReorgRevealSwap(stage) {
  const before = stage.querySelector('.reorg-mix-before')
  const after = stage.querySelector('.reorg-mix-after')
  const timeline = gsap.timeline()

  timeline.fromTo(
    before,
    { xPercent: 0, visibility: 'visible' },
    {
      xPercent: 104,
      duration: 0.32,
      ease: 'power2.in',
      clearProps: 'transform,visibility',
    },
  )
  timeline.fromTo(
    after,
    { xPercent: 104 },
    {
      xPercent: 0,
      duration: 0.45,
      ease: 'power3.out',
      immediateRender: true,
      clearProps: 'transform',
    },
  )

  return timeline
}

export function createSlideMotion(stage, slideId, entering, step, lastStep) {
  if (slideId === 'reorg-seed' && !entering && lastStep === 0 && step === 1) {
    return animateReorgRevealSwap(stage)
  }

  const visible = (selector, scope = stage) =>
    [...scope.querySelectorAll(selector)].filter(
      (node) => !node.closest('.pending-reveal'),
    )

  const targets = entering
    ? visible('[data-enter]')
    : visible('[data-reveal]').filter((node) => {
        const reveal = Number(node.dataset.reveal)
        return reveal > lastStep && reveal <= step
      })

  if (!targets.length) return

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const select = (selector) =>
    entering
      ? visible(selector)
      : targets.flatMap((node) => [
          ...(node.matches(selector) ? [node] : []),
          ...visible(selector, node),
        ])
  const lift = (selector, at = 0.1, y = 13, stagger = 0.07) =>
    motion(
      timeline,
      select(selector),
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.46,
        stagger,
      },
      at,
    )
  const mask = (selector, at = 0.13) =>
    motion(
      timeline,
      select(selector),
      { clipPath: 'inset(100% 0% 0% 0%)', y: 12 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        duration: 0.53,
        stagger: 0.075,
      },
      at,
    )
  const draw = (selector, at, duration = 0.5, stagger = 0.05) =>
    motion(
      timeline,
      select(selector),
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: 'left center',
        duration,
        stagger,
        ease: 'power2.inOut',
      },
      at,
    )
  const build = (selector, at, duration = 0.42, stagger = 0.045) =>
    motion(
      timeline,
      select(selector),
      { opacity: 0, scale: 0.65 },
      {
        opacity: 1,
        scale: 1,
        duration,
        stagger,
      },
      at,
    )

  const revealingLotteryRequirements = slideId === 'lottery' && !entering && step === 2
  motion(
    timeline,
    targets,
    { opacity: 0, y: entering ? 12 : 7 },
    {
      opacity: 1,
      y: 0,
      duration: entering ? 0.38 : 0.34,
      stagger: revealingLotteryRequirements ? 0.36 : 0.055,
    },
    0,
  )

  if (slideId === 'cover') {
    revealCoverTitle(timeline, stage)
    lift('.cover-subtitle, .cover-credit', 0.27, 10, 0.1)
    build('.orbit-core', 0.12, 0.7)
    build('.orbital .orbit', 0.17, 0.65, 0.105)
    build('.orbit-node', 0.52, 0.34, 0.08)
  } else if (slideId.startsWith('speaker-')) {
    mask('.speaker-intro h1', 0.08)
    build(
      '.orbit-track, .art-orbit-core, .art-orbit-satellite',
      0.11,
      0.48,
      0.08,
    )
    draw('.branch-stem, .branch-lines', 0.13, 0.38)
    build('.branch-node', 0.23, 0.43, 0.09)
    motion(
      timeline,
      select('.art-bars span'),
      { scaleY: 0, opacity: 0 },
      {
        scaleY: 1,
        opacity: 1,
        transformOrigin: 'bottom center',
        duration: 0.46,
        stagger: 0.065,
      },
      0.14,
    )
  } else if (slideId === 'lottery') {
    draw('[data-sweep]', entering ? 0.17 : 0.08, 0.58)
    lift('[data-after-sweep]', 0.21, 5)
  } else if (slideId === 'slots') {
    mask('.metric-row strong', 0.1)
    motion(
      timeline,
      select('.slots span'),
      { opacity: 0, scaleY: 0.14 },
      {
        opacity: 1,
        scaleY: 1,
        transformOrigin: 'bottom center',
        duration: 0.34,
        stagger: 0.018,
      },
      0.15,
    )
  } else if (slideId === 'seed') {
    lift('.process > *', 0.1, 11, 0.115)
    build('.block-list span', 0.24, 0.34, 0.08)
    lift('.comparison-line > *', 0.11, 7, 0.09)
    if (!entering && step === 2) {
      motion(
        timeline,
        visible('.block-list span:nth-child(2)'),
        { opacity: 1 },
        {
          opacity: 0.32,
          duration: 0.45,
        },
        0.1,
      )
    }
  } else if (slideId === 'mixing') {
    mask('.feature-card strong', 0.1)
  } else if (slideId === 'reorg') {
    draw('.reorg-stem, .reorg-route', 0.16, 0.38)
    build('.reorg-node', 0.08, 0.42, 0.09)
    if (!entering && step === 1) {
      const original = stage.querySelector('.reorg-original')
      const alternative = stage.querySelector('.reorg-alternative')
      motion(
        timeline,
        visible('.reorg-badge'),
        { y: original.offsetTop - alternative.offsetTop },
        {
          y: 0,
          duration: 0.54,
          ease: 'power3.inOut',
        },
        0,
      )
      motion(
        timeline,
        visible('.reorg-route--alternative'),
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: 'left', duration: 0.43 },
        0.14,
      )
    }
  } else if (slideId === 'reorg-seed') {
    lift('.reorg-mix-table tr', 0.08, 9, 0.075)
    lift('.reorg-mix-context p', 0.32, 6, 0.07)
    mask('.reorg-mix-takeaway', 0.04)
  } else if (slideId === 'model') {
    build('.model-card-mark', 0.08)
    lift('.model-card h2, .model-card p', 0.16, 7, 0.08)
  } else if (slideId === 'model-epochs' && entering) {
    lift('.epoch-period--current', 0.08, 9)
    lift('.epoch-seed', '>', 6)
    draw('.epoch-connector', '<0.06', 0.42)
    lift('.epoch-period--later', '>', 9)
  } else if (slideId === 'model-epochs') {
    build('.epoch-state-mark', 0.08, 0.33)
    lift('.epoch-state p', 0.14, 7)
  } else if (slideId === 'result-example' || slideId === 'results') {
    mask('.result-comparison strong', 0.16)
    motion(
      timeline,
      select('.results-table tbody tr > *'),
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.42,
        stagger: 0.055,
      },
      0.1,
    )
  } else if (slideId === 'mainnet') {
    mask('.mainnet-panel strong', 0.12)
    lift('.mainnet-panel > p', 0.25, 7)
  } else if (slideId === 'lido') {
    mask('.feature-card strong', 0.1)
    build('.lido-slots span', 0.28, 0.28, 0.055)
  } else if (slideId === 'limits' || slideId === 'defenses') {
    lift('.text-card > *', 0.12, 12, 0.09)
  } else if (slideId === 'takeaway') {
    lift('.takeaway-grid > div', 0.17, 14, 0.145)
  } else if (slideId === 'qa') {
    lift('.qa-links button', 0.14, 12, 0.1)
  }

  motion(
    timeline,
    select('[data-reel-end]'),
    { y: 0, yPercent: 0 },
    {
      y: 0,
      yPercent: (_, reel) => Number(reel.dataset.reelEnd),
      duration: 0.76,
      stagger: 0.055,
      ease: 'power3.inOut',
    },
    0.08,
  )
  return timeline
}
