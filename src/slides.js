export const speakers = [
  {
    number: 1,
    name: 'Zhaojun Liu',
    topic: 'How Ethereum uses RANDAO',
    time: '0–10 min',
    artwork: 'orbit',
    agenda: [
      {
        title: 'Proposer selection',
        detail: 'Who gets to propose the next block?',
      },
      {
        title: 'The RANDAO mix',
        detail: 'How block contributions shape the seed',
      },
      {
        title: 'Selfish mixing',
        detail: 'What changes when a block is withheld?',
      },
    ],
  },
  {
    number: 2,
    name: 'Zihao Liu',
    topic: 'RANDAO forking and the decision model',
    time: '10–20 min',
    artwork: 'branch',
    agenda: [
      { title: 'Chain reorganization', detail: 'How a reorg changes the seed' },
      {
        title: 'Decision model',
        detail: 'How the authors estimate long-term gains',
      },
      { title: 'Table 2', detail: 'How much does forking add?' },
    ],
  },
  {
    number: 3,
    name: 'Runzhou Dong',
    topic: 'Mainnet evidence and implications',
    time: '20–30 min',
    artwork: 'bars',
    agenda: [
      { title: 'Mainnet study', detail: 'What the authors tested' },
      { title: 'Two Lido cases', detail: 'What the reorganizations tell us' },
      {
        title: 'Protocol design',
        detail: 'Ways to make the randomness harder to bias',
      },
    ],
  },
]

function speakerSlide(speaker) {
  return {
    id: 'speaker-' + speaker.number,
    title: speaker.name,
    section: 'Speaker ' + speaker.number,
    speaker,
    theme: 'dark',
    steps: 0,
  }
}

export const slides = [
  {
    id: 'cover',
    title: 'Forking the RANDAO',
    section: 'RANDAO foundations',
    steps: 0,
  },
  speakerSlide(speakers[0]),
  {
    id: 'lottery',
    title: 'How often would your pool get to propose a block?',
    section: 'RANDAO foundations',
    steps: 2,
  },
  {
    id: 'slots',
    title: 'From stake to proposal slots',
    section: 'RANDAO foundations',
    source: 'Paper §2',
    steps: 0,
  },
  {
    id: 'seed',
    title: 'Which blocks contribute to the seed?',
    section: 'RANDAO foundations',
    source: 'Paper §2',
    steps: 2,
  },
  {
    id: 'mixing',
    title: 'Selfish mixing',
    section: 'RANDAO foundations',
    source: 'Paper §3.1',
    theme: 'dark',
    steps: 1,
  },
  speakerSlide(speakers[1]),
  {
    id: 'reorg',
    title: 'How a reorganization changes the seed',
    section: 'Forking and the model',
    source: 'Paper §3',
    theme: 'dark',
    steps: 2,
  },
  {
    id: 'model',
    title: 'What does the decision model capture?',
    section: 'Forking and the model',
    source: 'Paper §§3–4',
    steps: 3,
  },
  {
    id: 'results',
    title: 'How much does forking add?',
    section: 'Forking and the model',
    source: 'Paper Table 2 · Selected rows, rounded',
    steps: 2,
  },
  {
    id: 'limits',
    title: 'What the numbers mean',
    section: 'Forking and the model',
    source: 'Paper §4.4 and §8',
    steps: 0,
  },
  speakerSlide(speakers[2]),
  {
    id: 'mainnet',
    title: 'What did the authors look for on mainnet?',
    section: 'Mainnet evidence',
    source: 'Paper §5.1.3 and Table 5',
    steps: 1,
  },
  {
    id: 'lido',
    title: 'Two Lido reorganizations',
    section: 'Mainnet evidence',
    source: 'Paper §5.2.1',
    theme: 'dark',
    steps: 2,
  },
  {
    id: 'defenses',
    title: 'How could Ethereum reduce the risk?',
    section: 'Mainnet evidence',
    source: 'Paper §6 and §8',
    steps: 1,
  },
  {
    id: 'takeaway',
    title: 'Today’s chain can shape tomorrow’s proposer schedule.',
    section: 'Takeaway',
    theme: 'dark',
    steps: 0,
  },
  { id: 'qa', title: 'Questions?', section: 'Q&A', steps: 0 },
]

export const results = [
  { stake: '20%', mixing: '20.68%', combined: '20.96%' },
  { stake: '30%', mixing: '31.45%', combined: '32.84%' },
  { stake: '40%', mixing: '42.62%', combined: '47.49%' },
]

export const modelParts = [
  { name: 'State', detail: 'Who holds the relevant slots?' },
  { name: 'Action', detail: 'What choices does the pool have?' },
  { name: 'Transition', detail: 'How might future schedules change?' },
  { name: 'Reward', detail: 'How many proposal slots are gained or given up?' },
]
