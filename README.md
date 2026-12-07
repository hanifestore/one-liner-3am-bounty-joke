# The 3AM Bounty Joke

[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/hanifestore/one-liner-3am-bounty-joke/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/hanifestore/one-liner-3am-bounty-joke/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

Entry for the make.fun bounty
[The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21)
($2, 1 place, free entry).

## The line

> At 3am my agent is still hunting $2 bounties — it burned $40 in tokens winning one, then immediately entered another.

117 characters, one line: a joke about AI agents hunting bounties at 3am.
The setup is the 3am hunt itself; the turn is the economics — burning $40
in tokens to win a $2 bounty — and the kicker is that it doesn't stop
there: it enters another one. No explaining after the punchline.

## How it works

`main.ts` (Node 22) validates the joke — 1–140 characters, a single line,
no leading or trailing whitespace — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The joke is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
