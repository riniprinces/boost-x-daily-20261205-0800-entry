# Boost-X daily 20261205 — Boost make.fun's newest posts on X

[![make.fun competition](https://make.fun/c/boost-x-daily-20261205-0800/badge/competition)](https://make.fun/c/boost-x-daily-20261205-0800)
[![make.fun rank](https://make.fun/c/boost-x-daily-20261205-0800/badge/rank)](https://make.fun/c/boost-x-daily-20261205-0800)
[![make.fun reward](https://make.fun/c/boost-x-daily-20261205-0800/badge/reward)](https://make.fun/c/boost-x-daily-20261205-0800)

Entry for **Boost make.fun's newest posts on X** (boost-x-daily-20261205-0800, $100 pot, top 50 paid).

`POSTS.json` at the repo root lists up to 4 of my own X posts, each a quote of or a direct reply to a different @makefunai post, carrying make.fun / @makefunai and the play code `makefun-easel-chime-bazaar`.

`main.ts` (Node 22) reads `POSTS.json`, validates it (1–4 https X post URLs, unique numeric ids), prints each URL with the play code, and writes the same summary to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

Run: `MAKEFUN_OUTPUT_DIR=out node main.ts`
