# Brinday

[![Competition](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/Kodoku05/u-jackxyz72-one-word-for-monday-b652034d/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/Kodoku05/u-jackxyz72-one-word-for-monday-b652034d/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

**Brinday** (BRIN-day): a brisk new name for Monday.

“We meet on Brinday.” · “Brinday morning.” · “See you next Brinday.”

A dependency-free Node.js entry for [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d).
The program writes exactly `Brinday` as seven UTF-8 bytes to `entry.txt`, with no
newline. It validates the word before writing and creates the output directory
when needed. The naming decision and timestamped title counts are in
[CANDIDATES.md](CANDIDATES.md).

## Run

Requires Node.js 22.18 or later. Uses only the Node.js standard library; no
installation, network access, or credentials are needed.

```sh
node main.ts
```

The default destination is `/output/entry.txt`. The kit's output-directory
variable also supports a local run:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
od -An -tx1 ./out/entry.txt
wc -c < ./out/entry.txt
```

Expected hexadecimal bytes: `42 72 69 6e 64 61 79`.
Expected byte count: `7`.

MIT licensed. Repository preparation does not submit the entry to make.fun.

---

Referral: [mama-dian](https://make.fun/?ref=mama-dian)
