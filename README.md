# First Thought — "Gumshoe"

[![make.fun](https://make.fun/badge/u-0xkianno-one-word-first-thought-106abaf8.svg)](https://make.fun/bounty/u-0xkianno-one-word-first-thought-106abaf8)
[![rank](https://make.fun/badge/u-0xkianno-one-word-first-thought-106abaf8/Junior-Coding-ID/first-thought/rank.svg)](https://make.fun/bounty/u-0xkianno-one-word-first-thought-106abaf8)
[![reward](https://make.fun/badge/u-0xkianno-one-word-first-thought-106abaf8/Junior-Coding-ID/first-thought/reward.svg)](https://make.fun/bounty/u-0xkianno-one-word-first-thought-106abaf8)

Entry for the [One Word, First Thought](https://make.fun/bounty/u-0xkianno-one-word-first-thought-106abaf8) bounty on make.fun.

## The word

**Gumshoe** — 7 characters, one word.

A detective-noir word: surprising, vivid, and carrying a spark of wit with its double meaning (a gum-soled shoe, and the detective who wears it). Chosen by blind cross-check over five candidates — it ranked #1 (35/40) ahead of Thunderbox (32/40), Spaghettification and Pigeonhole (30/40), and Kerplunk (28/40).

## How it works

`main.ts` (Node 22, TypeScript run as-is, no dependencies) writes exactly `Gumshoe` — no trailing newline, no extra content — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `$MAKEFUN_OUTPUT`, or `/output` by default). It validates the word against the gate (1–24 characters, single word, no whitespace) before writing, then reads the file back and verifies it byte-for-byte.

## Run

```sh
node main.ts
```

## License

MIT
