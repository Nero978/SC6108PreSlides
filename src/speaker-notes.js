import { speakers } from './slides.js'

export const notes = {
  cover: {
    timing: '0:00–0:25',
    paragraphs: [
      'Good morning, everyone. Today we’re presenting Forking the RANDAO: Manipulating Ethereum’s Distributed Randomness Beacon, a paper by Ábel Nagy and colleagues, published at ACM CCS in 2025.',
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
  'speaker-2': {
    timing: '10:00',
    paragraphs: [
      '[Pause here for the handoff, then advance to the chain reorganization diagram.]',
    ],
  },
  'speaker-3': {
    timing: '20:00',
    paragraphs: [
      '[Pause here for the handoff, then advance to the mainnet study.]',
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
    timing: '10:00–12:30',
    paragraphs: [
      'Thanks. Let’s start with a block that has already been published. Users have seen it, and for a short time their view of the chain includes that block. Then the network adopts a competing branch. The previously published block is now outside the canonical chain. This change is called a chain reorganization, or a reorg.',
      '[Point to the shared parent and the original branch. Advance once to move the “Canonical chain” label to the competing branch.]',
      'Look at the highlighted block. Before the reorg, it contributes to the RANDAO mix. After the reorg, the chain the network adopts excludes it, so its contribution is left out. This can change the seed used for future proposer selection.',
      'The authors study when a pool might deliberately cause a short reorganization for that benefit. They call this RANDAO forking. Two conditions matter for their analysis. The pool needs enough influence for a competing branch to become canonical, and the relevant slots have to be assigned in a way that gives the pool the opportunity to act. The paper focuses on slots close to an epoch boundary, where a short reorg can change which contributions are included for that epoch.',
      '[Advance again to reveal the effects on RANDAO and recent transactions.]',
      'There’s also a consequence for users. Some of them may have seen their transactions included in the dropped block. A reorg can make those transactions disappear from the current chain view until they are included again. So the same event can affect both future proposer selection and the reliability of recent transaction inclusion.',
    ],
  },
  model: {
    timing: '12:30–15:00',
    paragraphs: [
      'Knowing that a reorg can change the seed still leaves an economic question. How often is the alternative worth taking, and what is the long-term effect of making these decisions repeatedly?',
      'The authors use a Markov decision process, or MDP. You can read the diagram as a sequence of four questions.',
      '[Reveal one box at a time.]',
      'First, what situation is the pool in? For example, which relevant slots belong to the pool, and which belong to honest validators? That’s the state.',
      'Second, what can the pool choose to do? It can follow the normal protocol, and in some situations it has other available choices. That’s the action.',
      'Third, what could happen next? Different choices can lead to different seeds and different future proposer schedules. The model accounts for the probabilities of those outcomes. Those are the transitions.',
      'Fourth, what does the pool gain or give up? The paper measures the benefit in blocks, accounting for proposal opportunities the pool sacrifices along the way. That’s the reward.',
      'The MDP compares choices across many epochs. A favorable future schedule is valuable partly because it gives the pool more blocks to propose. It can also put the pool in a better position to influence randomness again later. That feedback is one reason the authors model a sequence of decisions instead of measuring the effect of a single reorg.',
    ],
  },
  results: {
    timing: '15:00–18:00',
    paragraphs: [
      '[Show the three Ethereum columns below. Start with only the 30% row highlighted.]',
      'Let’s read just one row first. The first number, 30 percent, is how much stake the pool holds. The next two numbers are the estimated shares of proposal slots under different strategies.',
      'With selfish mixing alone, the pool gets about 31.45 percent. When the model lets the pool use forking as well, that rises to about 32.84 percent.',
      '[Pause, then point to the two strategy columns.]',
      'To see how much forking adds, compare 32.84 with 31.45. The difference is about 1.39 percentage points. To see the combined gain over the simple stake-proportional baseline, compare 32.84 with 30. That gives about 2.84 percentage points. Both comparisons use the same pool, but they answer different questions.',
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
      '[Return briefly to the 30% row.]',
      'Here is the result in one sentence. In the model, allowing a pool with 30 percent of the stake to use forking as well as selfish mixing increases its estimated share of proposal slots from about 31.45 to 32.84 percent.',
      'The modeling tells us what a strategic pool could gain under these assumptions. We can now ask whether real pools appear to have behaved this way.',
      'Handoff',
      `${speakers[2].name} will take us through the mainnet data, including two real reorganizations and what we can infer from them.`,
    ],
  },
  mainnet: {
    timing: '20:00–22:30',
    paragraphs: [
      'Thanks. The authors study Ethereum mainnet data from September 2022 to October 2024. They use public data to identify block proposers, group validators by staking entity where possible, and examine missed slots near epoch boundaries. They also look at reorganizations that could have affected RANDAO.',
      'A missed slot on its own is ambiguous. A validator could have intentionally withheld a block. It could also have had a connectivity or operational problem. A reorg is ambiguous too. For example, a late block can end up outside the canonical chain.',
      'So the authors look for a pattern across many observations. If a pool is systematically withholding blocks to improve its future schedule, we might expect it to receive unusually many future slots in the cases where it misses a tail slot. The authors compare the observed outcomes with what they would expect from the pools’ stake shares.',
      '[Show “Observed proposal slots” and “Expected proposal slots” side by side.]',
      'For example, in the missed-tail-slot test reported in Table 5, Lido received 746 future slots across the relevant observations, compared with about 752 expected. The resulting p-value was about 0.61. The test did not find evidence of an excess of proposal slots in those observations. That gives us some context for interpreting individual cases.',
    ],
  },
  lido: {
    timing: '22:30–25:00',
    paragraphs: [
      '[Show “Actual chain after reorg: 8 slots” and “Reconstructed chain without reorg: 7 slots.”]',
      'The authors identified two reorganizations involving Lido that were favorable to it. In each case, the proposer schedule derived from the actual chain gave Lido eight slots in the affected future epoch.',
      'The authors then asked a counterfactual question. What schedule would RANDAO have produced if the original block had stayed on the canonical chain? They reconstructed that alternative and obtained seven slots for Lido in each case.',
      'That leaves us with eight versus seven, twice. The comparison shows how much the reorganization changed Lido’s future schedule in those examples. It makes the paper’s mechanism concrete. A difference in which block ended up on the chain translated into a difference in who got to propose later.',
      '[Pause and point to the two numbers.]',
      'What we can infer about intent is more limited. The chain data shows the outcome, and the authors can calculate what would have happened under an alternative chain. Establishing that someone chose the reorganization for the purpose of influencing RANDAO takes additional evidence.',
      'Our summary of the mainnet findings is that the two reorganizations were favorable to Lido, and the study found no statistically significant evidence of systematic RANDAO manipulation in the data it examined.',
    ],
  },
  defenses: {
    timing: '25:00–27:30',
    paragraphs: [
      'The paper discusses two broad directions. One is to make manipulation harder within the existing protocol. For example, the authors discuss longer epochs and changes to the rules that influence short reorganizations. These changes aim to reduce opportunities for manipulation.',
      'The other direction is to redesign how the randomness is produced. One candidate the paper discusses is a verifiable delay function, or VDF. The basic idea is to make the final output take time to compute. If the output only becomes available after contributions have been committed, validators have less ability to choose whether to contribute based on the result they would get. The same idea creates a practical challenge. Ethereum needs to generate and use randomness on a tight schedule, and computing the output has hardware and timing costs.',
      'The paper also discusses weighted threshold verifiable random functions. The main question there is whether the protocol can scale to Ethereum’s very large validator set.',
      '[Point back to the seed diagram from Speaker 1.]',
      'These proposals reflect the design problem the paper identifies. Ethereum needs a seed quickly, and it needs the seed to be hard to bias. The way a protocol balances those requirements can affect who gets future opportunities to produce blocks.',
    ],
  },
  takeaway: {
    timing: '27:30–30:00',
    paragraphs: [
      'Let’s return to the question we opened with. Can a staking pool influence Ethereum’s randomness to get more chances to propose blocks?',
      'The paper shows a mechanism by which it can. RANDAO uses contributions from blocks on the canonical chain. If a short reorg changes which blocks survive, it can also change the seed used to select future proposers.',
      'The model shows how large the effect can be under its assumptions. For a pool with 30 percent of the stake, adding forking to selfish mixing raises the estimated share of proposal slots from 31.45 to 32.84 percent. The gain from adding forking is larger for the bigger pools in the examples we showed.',
      'The mainnet study gives us a separate finding. The authors identified two favorable reorganizations involving Lido, and they found no statistically significant evidence of systematic manipulation during the study period.',
      '[Pause. Leave the relationship on screen as you say the final sentence.]',
      'The broader takeaway is that the rules that decide which blocks stay on the chain today can influence who gets to produce blocks tomorrow. If we want to assess the fairness of Ethereum’s proposer selection, we need to consider both the randomness mechanism and the rules that determine the canonical chain.',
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
      'In each of the two cases, the reorganization increased Lido’s future allocation from seven slots to eight. That establishes how the allocation changed. The available observations were insufficient to establish deliberate manipulation.',
  },
  {
    speaker: 3,
    question: 'What’s the biggest limitation of the paper?',
    answer:
      'For the model, I’d point to the limited set of slot patterns and the assumption that every proposal slot has the same value. For the mainnet analysis, the hardest thing to infer from chain data is intent. The same observable outcome can arise from strategic behavior or from ordinary network conditions.',
  },
]
