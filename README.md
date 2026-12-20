# Boost X Daily

[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/geweipengchn/boost-x-daily-20261220/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/geweipengchn/boost-x-daily-20261220/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

Entry for [make.fun Boost](https://make.fun/bounty/boost-x-daily-20261219-2000):
up to four quote/reply posts listed in POSTS.json, each answering a different
@makefunai pool post from the floor post on, each carrying make.fun or
@makefunai plus this round's play code, each answered post liked first.

![make.fun](https://make.fun/badge/boost-x-daily-20261219-2000.svg)

## How it works

- `POSTS.json` — the entry: `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`
- `main.ts` — Node 22, standard library only: validates the list shape
  (1–4 distinct X status addresses, never @makefunai's own) and copies
  POSTS.json to `/output`, or `MAKEFUN_OUTPUT_DIR` outside the grader.
- Score is read by the house from X at the deadline:
  2 per repost and quote, 1 per like, views break ties. Top 50 share $100.

Run locally: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`

MIT licensed.
