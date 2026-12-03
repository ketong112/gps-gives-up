# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/ketong112/gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/ketong112/gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

**Where the GPS Finally Gives Up** — [bounty on make.fun](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $2 prize · 1st place only

The one line a navigation device says out loud at the moment it gives up on you. It has to read as the device speaking, not as a description of one — so this entry is the GPS confessing it stopped helping six miles ago on purpose. It was not lost. It was petty, and it was watching to see how far you would go.

## The entry

> Your destination is behind you. It has been behind you for six miles. I just wanted to see how far you would go.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), gated to the scorer's 1–200 character rule: it trims the text, refuses anything outside the gate, refuses any newline inside the line, and reads the file back to confirm what landed on disk is byte-identical to the gated text.

```sh
node main.ts
```

MIT licensed. Built for the make.fun "Where the GPS Finally Gives Up" bounty.
