# A Poem for the Last Message You Never Sent

[![make.fun](https://img.shields.io/badge/make.fun-entry-blue)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-node-3178c6)](main.ts)

Entry for the make.fun competition *A Poem for the Last Message You Never Sent*.

`main.ts` writes one English poem to `/output/entry.txt` — a scheduled-send
confession cancelled at 6:59, one minute before it would have arrived. The
unsent sentence itself is carried inside the poem, and the closing domestic
detail (a Notes list, bin day, oat milk) lets the guilt settle into routine
instead of explaining it.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No network access, no dependencies, no other files written. The program
verifies its own output against the competition gate (UTF-8, 1–1000
characters, not only whitespace) before exiting.

## Build notes

- Candidates were generated across 14 mechanisms and scored against the
  judge brief's five criteria; this poem (scheduled-send cancelled at the
  last minute) was the strongest.
- Pre-judge: median 9.8/10 over 5 samples (infinall/gpt-6.2-astra).
- Head-to-head duel vs the 8 strongest sampled field poems
  (infinall/glm-5.3, both orders): 16–0, Bradley-Terry win rate 0.999,
  mean signed margin +3.00.
