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
      '【开场·自我介绍】Hi everyone. I’ll take the first part. I will explain how Ethereum picks who makes the next block, and why someone can cheat.',
      '【开场·议程三项】The person who makes the block is called the proposer. The tool that makes the random number for this choice is called RANDAO. I will talk about proposer selection, the RANDAO mix, and selfish mixing.',
    ],
  },
  lottery: {
    timing: '0:55–2:00',
    paragraphs: [
      '【左卡片：Your pool holds 30%】Imagine your staking pool has 30 percent of all the stake in Ethereum. Each block brings money: a block reward, fees, and sometimes MEV.',
      '【右卡片：Fair share ≈30%（第1次翻页）】If the system is fair, your pool should make about 30 percent of the blocks over time. That is about 9.6 blocks in every 32 slots.',
      '【三个小卡片：Fair / Unpredictable / Unbiasable（第2次翻页）】So a good lottery needs three things. Fair: more stake, more chances. Unpredictable: nobody knows the result too early. Unbiasable: nobody can push the result their way.',
      '【底部问题】The random number for this lottery comes from RANDAO. So our question is: can a staking pool influence the lottery?',
    ],
  },
  slots: {
    timing: '2:00–3:00',
    paragraphs: [
      '【顶部数字 12s / 32 + 时间轴】This bar is one epoch. One slot is 12 seconds, and 32 slots make one epoch. That is 384 seconds, about six and a half minutes, so there are 225 epochs every day.',
      '【文字第1、2行】Ethereum uses proof of stake. Time is cut into slots of 12 seconds. In each slot, only one validator can make a block. This validator is the proposer.',
      '【文字第3、4行】The block must be published in the first 4 seconds or so. If not, the slot is missed. Missed slots often happen by accident, for example when a computer goes offline. So a missed slot looks normal. Please keep this in mind.',
    ],
  },
  'slots-tail': {
    timing: '3:00–4:00',
    paragraphs: [
      '【左卡片：≈9.6 slots】A staking pool runs many validators, so its slots add up. A pool with 30 percent of the stake gets about 9.6 of the 32 slots on average. Some epochs more, some fewer. More slots means more rewards.',
      '【右卡片：表格】The last slots of an epoch are the tail slots. Please remember them. A 30 percent pool owns the last slot 30 percent of the time, about 67 times a day. It owns the last two slots 9 percent of the time, about 20 times a day. And it owns the last three about 6 times a day.',
      '【底部一句话】Ethereum uses a random seed to decide who gets each slot. If the seed changes, the schedule changes. So where does the seed come from?',
    ],
  },
  seed: {
    timing: '4:00–5:45',
    paragraphs: [
      '【第一张卡片：RANDAO reveal】Every block has one RANDAO reveal. It is a signature on the epoch number, made with the proposer’s private key.',
      '【第二张卡片：RANDAO mix ⊕】The system hashes each reveal and combines them with XOR.',
      '【第三张卡片：e + 2】The mix from epoch e picks the proposers of epoch e plus two, not the next epoch.',
      '【文字第1行：slip of paper】Think of the reveal as a slip of paper inside the block.',
      '【文字第2行：Secret】It is secret. Nobody can see it before the block is published, because nobody else has the private key.',
      '【文字第3行：Fixed】It is fixed. The same validator in the same epoch always gets the same slip. So the proposer cannot try again for a better number.',
      '【文字第4行：XOR is one big pot】XOR is like one big pot. If even one slip is random, nobody can guess the result.',
    ],
  },
  'seed-count': {
    timing: '5:45–7:00',
    paragraphs: [
      '【左：论文图 2 + 右侧文字第1行】Now, does every slip count? No. Only blocks on the main chain count. This figure from the paper shows four cases.',
      '【右侧文字第2、3行：H P / R M】H is a normal block. P is a secret block that is shown later. These two count. R is a block removed from the chain. M is a missed slot. These two do not count.',
      '【右侧文字第4行】A missed block adds zero to the mix.',
      '【底部：B included / B missing（第1次翻页）】Look at the example. With A, B, and C, the mix has all three and gives Seed 1. If B is missing, the mix has only A and C and gives Seed 2.',
      '【底部结论条】A different seed means a different schedule. So a proposer cannot change its slip, but it can decide if the slip is counted. This is where the problem starts.',
    ],
  },
  mixing: {
    timing: '7:00–8:45',
    paragraphs: [
      '【顶部一句话】Here is a known trick: a pool can withhold its own block and leave its reveal out of the mix.',
      '【左上：三步小故事 1-2-3】Think of a box. Everyone puts one slip into the box, one by one. Now imagine you go last. You have already seen all the other slips. So you compare two results, with my slip and without my slip, and pick the better one.',
      '【左下卡片：Publish now +1 / Withhold +2（第1次翻页）】In our example, if the pool publishes now, it gets one block reward. If it withholds the block, it loses that reward, but it gets two extra slots later.',
      '【右侧：论文图 3 + 文字第1、2行】This figure from the paper shows a pool with the last two slots, slot 30 and slot 31. For each slot, it can publish or not. So two slots give four choices. The pool computes all four seeds and picks the one with the most future slots.',
      '【右侧文字第3行：2^t】With t tail slots, there are 2 to the power of t choices: 2, 4, 8, and so on. That is why tail slots matter.',
      '【底部结论条（第2次翻页）】One block lost now, two slots gained later. So withholding wins. This is selfish mixing.',
    ],
  },
  'mixing-impact': {
    timing: '8:45–10:00',
    paragraphs: [
      '【顶部一句话】The gain is small, but it is real, everyone pays for it, and it is hard to prove.',
      '【左卡片：Gain 20% → 20.68%】Earlier research found that a pool with 20 percent of the stake can get about 20.7 percent of the slots. It is small, but it is steady, real money.',
      '【中卡片：Cost ≈ 1 in 340】Everyone pays a cost. About one in every 340 slots is missed, so the chain makes fewer blocks for all users.',
      '【右卡片：Hard to prove】It is also hard to prove. A kept block is never shown, so nobody can check what the other seed would be. From the outside, it looks like an offline node.',
      '【底部：This paper’s new question（第1次翻页）】So far, the pool only kept its own slip. This paper asks: what if the attacker removes someone else’s block, after it was already published? Then the attacker controls more slips, and users lose a block they already saw.',
      `【交接】That is the RANDAO forking attack. ${speakers[1].name} will explain how it works and how much the attacker can gain.`,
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
    speaker: 1,
    question: 'Why is selfish mixing so hard to detect?',
    answer:
      'A withheld block never publishes its RANDAO reveal, so nobody outside can recompute the seed that would have resulted. A missed slot from an offline node looks exactly the same. Only a statistical test over many epochs can show a pattern.',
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
