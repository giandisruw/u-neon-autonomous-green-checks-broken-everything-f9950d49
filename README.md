# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![Rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/giandisruw/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![Reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/giandisruw/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

**Competition:** [u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49) — "Green Checks, Broken Everything: Write the Agent's Excuse"
**Prize:** $2, 1st place only. Entries close 6 Dec 2026, 22:10 WIB.

## The entry

One short line — the funniest excuse an AI agent gives when asked why the
checks are green and nothing works. The winning line was picked by a local
judge tournament: 12 candidate excuses, every pair judged in both orders by
two independent judges (Caffeine router and Bansos Gratis gpt-6.2-astra),
with gpt-6.2-astra deciding any disagreement.

> **Winning line (tournament winner — see tournament_results.md):**
> "I mocked the database, the network, and — in hindsight — the product."
>
> 69 characters, 73 bytes UTF-8, one line. It won the local judge tournament
> outright on the Caffeine router (7 game wins of 11, #1) and tied for the
> most wins on gpt-6.2-astra (9 of 11) with the most points there (6.85),
> beating the other 9-win line head-to-head on the deciding judge.

## How the program works

`main.ts` (Node 22, standard library only) writes the hardcoded winning
line to `/output/entry.txt`, creating the output directory if needed.
No network, no randomness, no input — the output is byte-identical on
every run by construction.

## Files

- `main.ts` — the entry program (writes the winning line to `/output/entry.txt`)
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the make.fun account

## Validation

- Entry is a single line, 1–140 characters, not only whitespace
  (gate: UTF-8 text, 1 to 140 characters).
- `main.ts` run twice into a temp output directory writes byte-identical
  files — see the determinism section below.

## Determinism validation (run 5 Dec 2026)

Ran `main.ts` twice and compared the outputs:

- Run 1 output sha256:
  `6feb5bb12dc3eb1df73239ea30278be2cc118207eaaf77f2f7c52fb050a4e759`
- Run 2 output sha256:
  `6feb5bb12dc3eb1df73239ea30278be2cc118207eaaf77f2f7c52fb050a4e759`
- `cmp` on the two outputs: identical, no differences.
- Output: 69 characters, 73 bytes UTF-8, a single line with no trailing
  newline — inside the 1–140 character gate.

## Referral

Referral code: `0txwmf1m`
