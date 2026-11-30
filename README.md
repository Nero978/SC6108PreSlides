# SC6108PreSlides

这是 NTU **SC6108 — Blockchain & Smart Contract Security** 课程的英文网页演示。我们用 web 幻灯片介绍论文 _Forking the RANDAO: Manipulating Ethereum’s Distributed Randomness Beacon_，从以太坊出块者选择讲到 RANDAO、链重组、模型结果与主网证据。 [论文原文（ACM CCS 2025）](https://doi.org/10.1145/3719027.3744852)

在线 Slides：https://sc6108.nettedx.com

## 启动项目

使用 **Node.js 24**。在项目根目录运行以下命令，然后打开终端显示的本地地址。

```bash
npm ci
npm run dev
```

## 演示操作

| 操作                 | 快捷键                  |
| -------------------- | ----------------------- |
| 推进动画或翻到下一页 | `→`、`Page Down` 或空格 |
| 回退一步或翻到上一页 | `←` 或 `Page Up`        |
| 打开幻灯片总览       | `O`                     |
| 打开当前页的英文讲稿 | `N`                     |
| 切换全屏             | `F`                     |
| 跳回封面或直达 Q&A   | `Home` / `End`          |

Notes 弹窗里的 **Previous / Next** 直接切换整页，幻灯片和讲稿会同步更新。按 `Esc` 可关闭弹窗。Q&A 页可以直接回到 RANDAO 流程、模型结果和 Lido 案例。

## 三位讲者的分工

| 时间        | 讲者         | 内容                                | 页面文件                                             |
| ----------- | ------------ | ----------------------------------- | ---------------------------------------------------- |
| 00:00–10:00 | Zhaojun Liu  | RANDAO、出块者选择与 selfish mixing | [SpeakerOneSlides.vue](src/SpeakerOneSlides.vue)     |
| 10:00–20:00 | Zihao Liu    | 链重组、决策模型与表 2              | [SpeakerTwoSlides.vue](src/SpeakerTwoSlides.vue)     |
| 20:00–30:00 | Runzhou Dong | 主网证据、局限与协议设计            | [SpeakerThreeSlides.vue](src/SpeakerThreeSlides.vue) |
| 30:00–40:00 | 全体         | Q&A                                 | [SlideContent.vue](src/SlideContent.vue)             |

## 修改内容与样式

- **页序、标题和讲者资料**放在 [slides.js](src/slides.js)。封面和讲者交接页的共用模板在 [SlideContent.vue](src/SlideContent.vue)。
- **英文逐页讲稿和 Q&A 参考答案**放在 [speaker-notes.js](src/speaker-notes.js)，以幻灯片 ID 对应页面。
- **GSAP 时间线**放在 [slide-motion.js](src/slide-motion.js)，包括封面逐字入场、循环轨道、按键揭示和关键数字的纵向滚动。
- **品牌配色**集中在 [colors.css](src/colors.css)，页面排版在 [slides.css](src/slides.css)。

提交修改前在项目根目录运行 `npm run lint`、`npm run format:check` 和 `npm run build`。需要自动整理格式时，运行 `npm run format`。
