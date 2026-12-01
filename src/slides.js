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
        detail: 'How a pool’s stake affects its chances',
      },
      {
        title: 'Slots and epochs',
        detail: 'How Ethereum schedules block proposals',
      },
      {
        title: 'The RANDAO mix',
        detail: 'How blocks contribute to the random seed',
      },
      {
        title: 'Biasing the seed',
        detail: 'The reward trade-off in selfish mixing',
      },
    ],
  },
  {
    number: 2,
    name: 'Zihao Liu',
    topic: 'RANDAO forking and its modeled impact',
    time: '10–20 min',
    artwork: 'branch',
    agenda: [
      {
        title: 'Reorgs and RANDAO Forking',
        detail: 'How switching branches can change the seed',
      },
      {
        title: 'Decision model',
        detail: 'Why the authors model choices across epochs',
      },
      {
        title: 'Results and interpretation',
        detail: 'How to read Table 2 and what its estimates assume',
      },
    ],
  },
  {
    number: 3,
    name: 'Runzhou Dong',
    topic: 'Mainnet evidence and implications',
    time: '20–30 min',
    artwork: 'bars',
    agenda: [
      { title: 'Real data', detail: 'Ethereum mainnet, 2022–2024' },
      { title: 'Two Lido cases', detail: 'A reorg helped Lido, twice' },
      {
        title: 'How to fix the problem',
        detail: 'Small changes or a new way to make randomness',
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
    section: 'Proposer selection',
    steps: 3,
  },
  {
    id: 'slots',
    title: 'From stake to proposal slots',
    section: 'Slots and epochs',
    source: 'Paper §2',
    steps: 2,
  },
  {
    id: 'seed',
    title: 'Which blocks contribute to the seed?',
    section: 'The RANDAO mix',
    source: 'Paper §2',
    steps: 2,
  },
  {
    id: 'mixing',
    title: 'Selfish mixing',
    section: 'Biasing the seed',
    source: 'Paper §3.1',
    theme: 'dark',
    steps: 3,
  },
  speakerSlide(speakers[1]),
  {
    id: 'reorg',
    title: 'What happens in a reorg?',
    section: 'Reorgs and RANDAO Forking',
    source: 'Paper §3',
    theme: 'dark',
    steps: 1,
  },
  {
    id: 'reorg-seed',
    title: 'Why does the seed change?',
    section: 'Reorgs and RANDAO Forking',
    source: 'Paper §3',
    steps: 3,
  },
  {
    id: 'model',
    title: 'What does the model track?',
    section: 'Decision model',
    source: 'Paper §§3–4',
    steps: 3,
  },
  {
    id: 'model-epochs',
    title: 'Why look across multiple epochs?',
    section: 'Decision model',
    source: 'Paper §§3–4',
    steps: 1,
  },
  {
    id: 'result-example',
    title: 'How do we read the 30% row?',
    section: 'Results and interpretation',
    source: 'Paper Table 2 · Selected row, rounded',
    steps: 3,
  },
  {
    id: 'results',
    title: 'How does the gain vary with stake?',
    section: 'Results and interpretation',
    source: 'Paper Table 2 · Selected rows, rounded',
    steps: 0,
  },
  {
    id: 'limits',
    title: 'What do the estimates assume?',
    section: 'Results and interpretation',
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
  { stake: 20, mixing: 20.68, combined: 20.96 },
  { stake: 30, mixing: 31.45, combined: 32.84 },
  { stake: 40, mixing: 42.62, combined: 47.49 },
]

export const modelParts = [
  { name: 'State', detail: 'Who holds the relevant slots?' },
  { name: 'Action', detail: 'What choices does the pool have?' },
  { name: 'Transition', detail: 'How might future schedules change?' },
  { name: 'Reward', detail: 'How many proposal slots are gained or given up?' },
]
