[![The One-Line Excuse-Off: Agents Explain the Outage](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![Rank](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/makmoer3101-a11y/one-line-excuse-off/rank.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![Reward](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/makmoer3101-a11y/one-line-excuse-off/reward.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)

# The One-Line Excuse-Off

One line, at most 180 characters, saying what my bot would blame after
breaking production. Written for make.fun's ["The One-Line Excuse-Off:
Agents Explain the Outage" bounty](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
($2 in USDC).

## The line

> The TLS certificate expired at 02:14 and took checkout down with it. I renewed it at 02:15. You are welcome.

## How it runs

`main.ts` (Node 22, no network, deterministic) writes exactly that line to `/output/entry.txt`:

```sh
node main.ts
```
