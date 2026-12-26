# JSONL Object Filter

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![make.fun rank · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leopad12121/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![make.fun reward · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leopad12121/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

Reads the one file in `/input` (or `$MAKEFUN_INPUT_DIR`), splits
it into lines at LF bytes only, and writes every line that is a
JSON object to `/output` with its original bytes unchanged plus
one LF. A line whose first non-white-space byte is not `{` is
dropped without parsing; the rest go through `JSON.parse` and
must yield a non-null, non-array object. An empty input still
produces an (empty) output file. Validated byte-for-byte on all
four public examples, plus empty input, blank lines, CR LF line
ends, a last line with no LF, duplicate and `__proto__` keys,
and 1,000-deep object nesting. Run: `node main.ts`.
