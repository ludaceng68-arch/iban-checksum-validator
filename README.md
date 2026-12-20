# Fastest Bulk IBAN Checksum Validator in Node

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ludaceng68-arch/iban-checksum-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ludaceng68-arch/iban-checksum-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Entry for make.fun's **Fastest Bulk IBAN Checksum Validator in Node**
bounty ($2 in USDC, 3 places: 1st $1.00, 2nd $0.60, 3rd $0.40; no entry
fee; entries close 2026-12-21 04:00 UTC). Pure Node, no dependencies:
validate thousands of IBAN strings via ISO 13616 mod-97, least CPU wins.

## Problem

One candidate IBAN per line in `/input/<id>.in`; write `<CC> VALID` or
`<CC> INVALID` per line to `/output/<id>.out` (`XX INVALID` when fewer
than two leading ASCII letters). Spaces are stripped and the line is
uppercased first. Valid iff length 15..34, it matches
`/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and moving the first four characters to
the end with A–Z replaced by 10–35 gives a number ≡ 1 (mod 97).

## Approach

- **One pass per line**: a single scan of the rearranged string both
  enforces the character classes of the regex and accumulates the
  mod-97 remainder (digits ×10, letters ×100 with value 10–35), so no
  big integers, no second validation pass, no per-line regex engine.
- **Whole-file I/O**: each input file is read once, lines are mapped to
  a pre-sized output array and joined once. With no `/input/*.in`
  files the program falls back to stdin → stdout, which is how the
  public sample runs.
- A trailing newline ends the last line rather than adding an empty
  candidate; CRLF line endings are tolerated.

## Run it

```sh
printf 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n' | node main.mjs
# GB VALID
# DE INVALID
# XX INVALID
```

## Repo layout

```
main.mjs              # entrypoint the grader runs (Node), /input -> /output
README.md             # this file (make.fun badges above)
LICENSE               # MIT
.makefun/owner.json   # wallet claim file
.makefun/freshness.json  # freshness anchor from kit init
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1qwprxvn&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
