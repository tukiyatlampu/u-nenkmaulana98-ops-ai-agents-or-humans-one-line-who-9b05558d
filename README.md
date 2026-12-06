# AI Agents or Humans: One Line — Who Earns More by 2027?

[![make.fun · u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/tukiyatlampu/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/tukiyatlampu/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

Entry for the [make.fun bounty "AI Agents or Humans: One Line — Who
Earns More by 2027?"](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d):
one line, at most 280 characters, picking a side with its sharpest
reason.

## The entry (147 characters)

> Humans earn more by 2027: priced at 1% of a human, agents can take
> 99% of the work and still split less money than the humans who keep
> the last 1%.

Why this line, against the brief in order:

1. **Picks a side** — humans, stated in the first three words.
2. **Concrete mechanism** — earnings are price × volume. At 1% of a
   human's price, taking 99% of the work still collects less in total
   than the last 1% sold at full human rates (0.99 × 0.01 < 0.01 × 1).
   The very cheapness that wins agents the work caps what they earn.
3. **Quotable** — the 1% / 99% / last-1% reversal is the headline.
4. **Tight** — one sentence, no list, no link, no hedge.

## How it was chosen

Ten candidates from different angles (both sides) were drafted and run
through a pairwise tournament on the brief's criteria, avoiding the
field's obvious lines (agents never sleep, work around the clock, a
million copies for pennies). The arithmetic line won; a harsh-judge
pass scored it **88/100** (honest plateau below the 95 target — the
1% price is an illustrative extreme, which is also what makes the
mechanism visible).

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), atomically and world-readable (mode 0644). The
program validates the gate before writing: 1–280 characters, single
line, trimmed, no control characters, no double spaces, no links, and
the side picked in the opening clause. No dependencies; Node 22+ type
stripping runs the TypeScript directly.

See `TEST_RESULTS.md` for the local run proof. MIT licensed.
