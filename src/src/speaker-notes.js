import { speakers } from './slides.js'

export const notes = {
  cover: {
    timing: '0:00–0:25',
    paragraphs: [
      'Good evening, everyone. Today we’re presenting Forking the RANDAO: Manipulating Ethereum’s Distributed Randomness Beacon, a paper by Ábel Nagy and colleagues, published at ACM CCS in 2025.',
    ],
  },
  'speaker-1': {
    timing: '0:25–0:55',
    paragraphs: [
      'We’ll start with how Ethereum selects block proposers, then look at how RANDAO produces the random seed and what happens when a block is withheld.',
      'A proposer is the validator selected to put forward a block. RANDAO is the mechanism that supplies randomness for future selections. Let’s start with a question about how often a pool gets selected.',
    ],
  },
  lottery: {
    timing: '0:55–2:00',
    paragraphs: [
      'Suppose your staking pool has 30 percent of all the stake in Ethereum. Over a long period, how many chances would you expect it to get to propose a block?',
      '[Pause and let the audience think. Then reveal the expected baseline.]',
      'About 30 percent is a reasonable baseline. Over many rounds, we expect the pool’s share of proposal opportunities to be roughly in line with its share of the stake.',
      '[Reveal the question at the bottom of the slide.]',
      'Can a staking pool influence the lottery? Imagine the pool still holds 30 percent of the stake, but it can shift the future schedule in its favor. That is the possibility this paper examines.',
    ],
  },
  slots: {
    timing: '2:00–4:30',
    paragraphs: [
      '[Show a timeline with 32 slots. Highlight one slot and label it “one selected proposer.”]',
      'Ethereum divides time into slots. Each slot lasts 12 seconds and gives one selected validator the opportunity to propose a block. If that validator fails to publish a block, that opportunity can go unused.',
      'Thirty-two slots make up an epoch, which lasts about six and a half minutes. In the paper, you’ll hear us talk about tail slots. Those are simply the slots near the end of an epoch.',
      'A second distinction is between a validator and a staking pool. A validator is an individual participant in the protocol. A pool can be associated with many validators, so its share of proposal opportunities adds up across those validators. When we say that a pool gets more proposal slots, we mean that validators belonging to the pool are selected more often in total.',
      '[Point to one slot, then to two different slots assigned to the same pool.]',
      'Why do these opportunities matter? A proposer that successfully puts a block on the chain can earn rewards. A pool that gets more proposal slots normally has more chances to earn those rewards.',
      'So Ethereum needs a way to decide who proposes each block. The protocol uses a random seed as an input to that selection. If the seed changes, the future proposer schedule can change as well. The next question is where that seed comes from.',
    ],
  },
  seed: {
    timing: '4:30–7:30',
    paragraphs: [
      '[Show three blocks with contributions labeled A, B, and C. Then show the same diagram without block B.]',
      'Think of each block as a page in a class logbook. Each person who submits a page also attaches a slip of paper. At the end of the round, the class mixes the slips attached to the pages it has kept. The mixed result is used in a future draw.',
      'In Ethereum, the slip is called a RANDAO reveal. A proposer includes it in the block. The protocol hashes these reveals and combines them using an operation called XOR.',
      'Here’s what matters for the paper. With all three blocks on the chain, the mix includes A, B, and C. If block B is absent, the mix includes only A and C. A different mix can give us a different seed, which can give us a different proposer schedule.',
      '[Trace the arrows on the slide from “blocks” to “seed” to “future proposers.”]',
      'The chain the network adopts is called the canonical chain. For this paper, the important rule is that a contribution counts if its block is on that chain. A block may have been seen by users and still end up outside the canonical chain after a short reorganization. We’ll come back to that in the next section.',
      'There’s also a time delay. In the paper’s notation, the RANDAO output from epoch e is used to determine the proposer schedule for epoch e plus two. So a change to the blocks included today can affect who gets to propose a couple of epochs later.',
    ],
  },
  mixing: {
    timing: '7:30–10:00',
    paragraphs: [
      'The strategy studied in earlier work is called selfish mixing. Suppose a pool is assigned a slot near the end of an epoch. It can publish its block and earn the immediate reward. It can also withhold the block, in which case its contribution is left out of the RANDAO mix.',
      'A new seed gives a new schedule. That schedule might give the pool more slots or fewer slots. So the economic question is whether a favorable future schedule can be worth giving up an immediate reward.',
      'Here’s a simple example. Imagine that publishing now earns the pool one block reward, but withholding gives it two additional proposal opportunities in a later epoch. If those opportunities are equally valuable and the pool can use both of them, giving up one now may be worthwhile.',
      '[Pause on “one now, two later.”]',
      'The position near the end of the epoch matters because fewer contributions remain unknown. That makes the relationship between the last few blocks and the resulting seed easier to reason about.',
      'So far, the pool has influenced the mix by withholding its own block. This paper asks what happens when the block left out belongs to another validator and has already been published.',
      'Handoff',
      `That brings us to the paper’s main contribution. ${speakers[1].name} will explain how a short chain reorganization affects RANDAO and how the authors estimate the long-term gains.`,
    ],
  },
  reorg: {
    timing: '10:00–11:15',
    paragraphs: [
      'Thanks. Start at block A. Blocks B and C both build on A. At first the network follows A, then B. B has already been published and users can see its transactions on the chain.',
      '[Trace A to B. Advance once, then trace A to C as the “Canonical chain” label moves.]',
      'Now the network follows A, then C. A stays in place, and B is outside the chain the network follows. This switch is a chain reorganization, or reorg. Let’s see what it changes for RANDAO.',
    ],
  },
  'reorg-seed': {
    timing: '11:15–12:30',
    paragraphs: [
      '[Point to A and B on the left.]',
      'In this simplified example, we combine the contributions from A and B using XOR.',
      '[Advance once. Let B slide out and C slide in.]',
      'After the reorg, C contributes in B’s place.',
      '[Advance again to show the table and the two notes below it. Point across A’s row, then compare B and C.]',
      'A contributes in both cases. B contributes before the reorg, and C contributes after it.',
      'The paper calls deliberate reorganization to influence the mix RANDAO forking. The authors focus on epoch boundaries because a short reorg there can change which reveals count for that epoch. Their analysis considers whether a competing branch can become canonical and how the relevant slots are assigned.',
      'There’s also an effect on users. If a user saw a transaction in B, it may drop out of the canonical chain and need to be included again.',
      '[Advance once more to reveal the takeaway.]',
      'If the mix changes the seed, different validators may get the chance to propose future blocks.',
    ],
  },
  model: {
    timing: '12:30–14:00',
    paragraphs: [
      'We’ve seen how a reorg can change the seed. The next question is how the authors estimate the long-term effect when a pool faces these choices repeatedly.',
      'The authors use a Markov decision process, or MDP. You can read the diagram as a sequence of four questions.',
      '[State is visible first. Reveal Action, Transition, and Reward in order.]',
      'First, what situation is the pool in? For example, which relevant slots belong to the pool, and which belong to honest validators? That’s the state.',
      'Second, what can the pool choose to do? It can follow the normal protocol, and in some situations it has other available choices. That’s the action.',
      'Third, what could happen next? Different choices can lead to different seeds and different future proposer schedules. The model accounts for the probabilities of those outcomes. Those are the transitions.',
      'Fourth, what does the pool gain or give up? The paper measures the benefit in blocks, accounting for proposal opportunities the pool sacrifices along the way. That’s the reward.',
    ],
  },
  'model-epochs': {
    timing: '14:00–15:00',
    paragraphs: [
      '[Start at Current epoch. Follow the seed arrow to the proposer schedule in Later epoch.]',
      'A decision can affect which reveals go into the mix. A different seed can then change which proposal slots the pool gets in a later epoch.',
      '[Advance once to reveal the options in a later epoch.]',
      'That future schedule shapes the choices the pool can make later. The new schedule becomes part of the state the MDP considers. That’s why the model counts both gains and sacrificed opportunities across many epochs.',
      'The model gives us an estimate of the long-term share of proposal slots. Let’s see how to read that estimate in Table 2.',
    ],
  },
  'result-example': {
    timing: '15:00–16:30',
    paragraphs: [
      '[Start with the 30% row. Reveal each baseline comparison as you explain it.]',
      'Let’s read just one row first. The first number, 30 percent, is how much stake the pool holds. The next two numbers are the estimated shares of proposal slots under different strategies.',
      'With selfish mixing alone, the pool gets about 31.45 percent. When the model lets the pool use forking as well, that rises to about 32.84 percent.',
      '[Reveal the gain from selfish mixing.]',
      'Compare 31.45 with the 30 percent stake baseline. Selfish mixing alone adds about 1.45 percentage points.',
      '[Reveal the gain from adding forking.]',
      'To see how much forking adds, compare 32.84 with 31.45. The difference is about 1.39 percentage points.',
      '[Reveal the combined gain over stake.]',
      'To measure the combined gain over the stake-proportional baseline, compare 32.84 with 30. That gives about 2.84 percentage points.',
    ],
  },
  results: {
    timing: '16:30–18:00',
    paragraphs: [
      '[Point to the last column. It shows the gain from adding forking, the middle comparison on the previous slide.]',
      'Now look at the other two rows. At 20 percent stake, adding forking raises the modeled share by about 0.28 percentage points. At 40 percent stake, it raises the share by about 4.87 percentage points. So in these examples, the larger pool gains considerably more from adding forking.',
      'That is the main result I’d take from the table. The authors’ model suggests that the value of having forking available grows with stake. A large pool can receive a share of proposal slots that is meaningfully higher than its share of the stake.',
    ],
  },
  limits: {
    timing: '18:00–20:00',
    paragraphs: [
      'There are two details that matter when we interpret these numbers.',
      'First, the authors evaluate a limited set of slot patterns around epoch boundaries. They focus on this part of the schedule because it matters for RANDAO and because including more possible patterns makes the model much larger. The results quantify the strategies the authors were able to evaluate.',
      'Second, the model values proposal slots equally. This gives the authors a common unit for comparing strategies. On mainnet, the value of a block can vary with transaction fees and other opportunities. So we should report the result in the same unit as the paper: a share of proposal slots.',
      '[Point to the 30% example in the caption.]',
      'Here is the result in one sentence. In the model, allowing a pool with 30 percent of the stake to use forking as well as selfish mixing increases its estimated share of proposal slots from about 31.45 to 32.84 percent.',
      'The modeling tells us what a strategic pool could gain under these assumptions. We can now ask whether real pools appear to have behaved this way.',
      'Handoff',
      `${speakers[2].name} will take us through the mainnet data, including two real reorganizations and what we can infer from them.`,
    ],
  },
  'speaker-3': {
    timing: '20:00',
    paragraphs: [
      'Thanks. I will talk about three things.',
      'Real data, two Lido cases, and how to fix the problem.',
    ],
  },
  mainnet: {
    timing: '20:00–22:30',
    paragraphs: [
      'Now let’s look at real data.',
      'The authors checked Ethereum from 2022 to 2024.',
      'They looked at missed slots and reorgs.',
      'But one missed slot proves nothing.',
      'Maybe the pool cheated. Maybe it just went offline.',
      'So they looked for a pattern.',
      'If a pool cheats, it should get more slots than normal.',
      '[Press →]',
      'Here is Lido. Lido got 746 slots.',
      'We expected about 752.',
      '[停两秒，指着 746 和 752]',
      'So Lido got a little less, not more.',
      'The p-value is 0.61. The gap can easily come from luck.',
      'So there is no sign of cheating here.',
    ],
  },
  lido: {
    timing: '22:30–25:00',
    paragraphs: [
      'But the authors found two special cases.',
      'In both, a reorg helped Lido.',
      'With the reorg, Lido got eight slots.',
      '[Press →]',
      'Without the reorg, it would get seven.',
      'Eight versus seven, two times.',
      '[停两秒，指着 8 和 7]',
      'So the idea is real. One block can change the future schedule.',
      '[Press →]',
      'But did Lido do it on purpose? We don’t know.',
      'The data shows what happened, not why.',
      'Overall, there is no statistically significant evidence of manipulation.',
    ],
  },
  defenses: {
    timing: '25:00–27:30',
    paragraphs: [
      'So how can Ethereum fix this? There are two ideas.',
      'Idea one: small changes.',
      'For example, longer epochs, or stricter rules for reorgs.',
      'This gives cheaters fewer chances.',
      '[Press →]',
      'Idea two: a new way to make the random number.',
      'One tool is a VDF, a verifiable delay function.',
      'It makes the result take a long time to compute.',
      'So nobody can see the result before they choose.',
      'But it is slow and needs special hardware.',
      'In short, we need randomness that is fast and hard to cheat.',
      '[If asked about VRF] Another tool is VRF. The question is whether it works with so many validators.',
    ],
  },
  takeaway: {
    timing: '27:30–30:00',
    paragraphs: [
      'Let’s go back to our first question.',
      'Can a pool bend the randomness? Yes, it can.',
      'Mechanism: a reorg changes which blocks count, so it changes the seed.',
      'Model: with 30% stake, the share goes from 31.45 to 32.84 percent.',
      'Mainnet: two reorgs helped Lido, but no clear proof of cheating.',
      '[停顿]',
      'Our final message: today’s chain can shape tomorrow’s proposers.',
      'Thank you. We’re happy to take questions.',
    ],
  },
}

export const questions = [
  {
    speaker: 1,
    question: 'Why are slots near the end of an epoch important?',
    answer:
      'By the end of the epoch, most of the contributions have already been published. That makes it easier to evaluate how including or excluding one of the final blocks would change the seed used for future proposer selection.',
  },
  {
    speaker: 1,
    question: 'Can a validator just choose a different RANDAO reveal?',
    answer:
      'For a given validator and epoch, the reveal is derived from a deterministic signature. The choice studied in this paper concerns whether a block’s contribution ends up in the canonical chain.',
  },
  {
    speaker: 2,
    question: 'What does 32.84 percent actually measure?',
    answer:
      'It’s the model’s estimate of the long-term share of proposal slots for a pool with 30 percent of the total stake using both strategies. The estimated increase over selfish mixing alone is about 1.39 percentage points.',
  },
  {
    speaker: 2,
    question: 'Why use an MDP instead of counting the gain from one reorg?',
    answer:
      'A reorg can change future proposal assignments. Those assignments can affect what choices the pool has in later epochs. The MDP captures that sequence of decisions and their long-term costs and benefits.',
  },
  {
    speaker: 2,
    question:
      'Does an increase in proposal share translate directly to profit?',
    answer:
      'The model measures gains in proposal slots and treats them as equally valuable. Estimating profit would also require information about the value of individual blocks and the costs of carrying out the strategy.',
  },
  {
    speaker: 3,
    question: 'Did the paper prove that Lido deliberately manipulated RANDAO?',
    answer:
      'No. In both cases, the reorg moved Lido from seven slots to eight. That shows what changed. But the data was not enough to show that Lido did it on purpose.',
  },
  {
    speaker: 3,
    question: 'What’s the biggest limitation of the paper?',
    answer:
      'For the model, it only checks some slot patterns, and it treats every slot as worth the same. For the real data, the hardest part is intent. The same result can come from a planned attack or from normal network delays.',
  },
]
