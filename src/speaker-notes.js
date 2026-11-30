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
      '[Advance again to show the table. Point across A’s row, then compare B and C.]',
      'A contributes in both cases. B contributes before the reorg, and C contributes after it.',
      '[Advance once more to reveal the takeaway.]',
      'That change in the mix can change the seed used for future proposer selection.',
      'The authors study when a pool might deliberately cause a short reorganization for that benefit. They call this RANDAO forking. Two conditions matter for their analysis. The pool needs enough influence for a competing branch to become canonical, and the relevant slots have to be assigned in a way that gives the pool the opportunity to act. The paper focuses on slots close to an epoch boundary, where a short reorg can change which contributions are included for that epoch.',
      'There’s also a consequence for users. They may have seen their transactions in B. After the reorg, those transactions may disappear from the canonical chain until they are included again.',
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
      'The first two steps show a decision and one way it can affect the future. A different seed can give the pool a different set of proposal slots.',
      '[Reveal the final step and the caption.]',
      'A favorable future schedule is valuable partly because it gives the pool more blocks to propose. The schedule also affects what choices are available later. That feedback is why the MDP compares decisions across many epochs and counts both gains and sacrificed opportunities.',
      'The model gives us an estimate of the long-term share of proposal slots. Let’s see how to read that estimate in Table 2.',
    ],
  },
  'result-example': {
    timing: '15:00–16:30',
    paragraphs: [
      '[Start with the 30% row. Reveal each baseline comparison as you explain it.]',
      'Let’s read just one row first. The first number, 30 percent, is how much stake the pool holds. The next two numbers are the estimated shares of proposal slots under different strategies.',
      'With selfish mixing alone, the pool gets about 31.45 percent. When the model lets the pool use forking as well, that rises to about 32.84 percent.',
      '[Reveal the gain from adding forking.]',
      'To see how much forking adds, compare 32.84 with 31.45. The difference is about 1.39 percentage points.',
      '[Reveal the combined gain over stake.]',
      'To measure the gain over the stake-proportional baseline, compare 32.84 with 30. That gives about 2.84 percentage points. Both comparisons use the same pool, but they answer different questions.',
    ],
  },
  results: {
    timing: '16:30–18:00',
    paragraphs: [
      '[Point to the last column. It uses the first comparison from the previous slide.]',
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
  mainnet: {
    timing: '20:00–22:30',
    paragraphs: [
      'Thanks. Now let’s look at real data. The authors studied Ethereum mainnet from September 2022 to October 2024. They used public data to see who proposed each block, and they grouped validators by staking pool where they could. Then they looked at missed slots near the end of each epoch, and at reorgs that could have changed RANDAO.',
      'One missed slot does not tell us much. A pool may have held back a block on purpose. Or its node may simply have gone offline. A reorg is the same. A block that arrives late can drop out of the chain by accident.',
      'So the authors looked for a pattern across many cases. If a pool often skips a slot on purpose to get a better schedule, then after those skips it should get more future slots than normal. So the authors compared the slots each pool really got with the slots its stake would predict.',
      '[Advance once to reveal Lido’s test: 746 observed vs. ≈752 expected, p ≈ 0.61.]',
      'Here is one example from Table 5. After missing a slot at the end of an epoch, Lido got 746 future slots. Based on its stake, we would expect about 752. So Lido got slightly fewer, not more. The p-value was about 0.61, which means this gap is easy to explain by chance. In short, this test found no sign that Lido got extra slots. Let’s keep that in mind as we look at two single cases.',
    ],
  },
  lido: {
    timing: '22:30–25:00',
    paragraphs: [
      '[The observed-chain card with 8 slots is already on screen.]',
      'The authors found two reorgs that helped Lido. In both cases, the real chain gave Lido eight slots in a later epoch.',
      '[Advance once to reveal the reconstructed-chain card with 7 slots.]',
      'Then they asked a what-if question. What if the dropped block had stayed on the chain? They worked out the schedule for that case, and Lido would have had seven slots each time.',
      'So it is eight versus seven, two times. This makes the idea concrete. A change in which block stayed on the chain changed who got to propose later.',
      '[Pause and point to the two numbers.]',
      '[Advance again to reveal the caption on intent.]',
      'But we have to be careful about intent. The data shows what happened, and the authors can work out what would have happened otherwise. But it cannot tell us why it happened. To say that someone caused the reorg on purpose to change RANDAO, we would need more evidence.',
      'So, to sum up the mainnet part: the two reorgs helped Lido, but the study found no statistically significant evidence that anyone was manipulating RANDAO on a regular basis.',
    ],
  },
  defenses: {
    timing: '25:00–27:30',
    paragraphs: [
      'So how can Ethereum lower this risk? The paper gives two main ideas. The first is to make cheating harder with small changes to today’s rules. For example, epochs could be longer, or the rules around short reorgs could change. Both give a pool fewer chances to cheat.',
      '[Advance once to reveal “Redesign the beacon.”]',
      'The second idea is to change how the random number is made. One option is a verifiable delay function, or VDF. The idea is simple: the final number takes a long time to compute. By the time anyone can see the result, everyone has already made their choice. So a pool cannot decide whether to publish based on the result. The problem is speed. Ethereum needs new random numbers all the time, and a VDF needs special hardware and extra time.',
      'Another option is called a weighted threshold VRF. The main question here is whether it can work with Ethereum’s huge number of validators.',
      'Think back to the seed diagram from the start of the talk. All these ideas try to solve the same problem. Ethereum needs a random number that is fast to make and hard to bend. How it balances these two goals decides who gets to propose blocks in the future.',
    ],
  },
  takeaway: {
    timing: '27:30–30:00',
    paragraphs: [
      'Let’s go back to our first question. Can a staking pool bend Ethereum’s randomness to get more chances to propose blocks?',
      'The paper shows that it can. RANDAO only counts blocks on the main chain. If a short reorg changes which blocks stay, it also changes the random number that picks future proposers.',
      'The model shows how big the effect can be. For a pool with 30 percent of the stake, adding forking to selfish mixing raises its share of slots from 31.45 to 32.84 percent. And in our examples, bigger pools gain more from forking.',
      'The real data tells a different story. The authors found two reorgs that helped Lido, but no statistically significant evidence of regular manipulation during the study period.',
      '[Pause. Leave the relationship on screen as you say the final sentence.]',
      'So the big lesson is simple: the rules that decide which blocks stay on the chain today can decide who makes blocks tomorrow. To judge whether Ethereum is fair, we need to look at both the random number and the rules for the main chain.',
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
