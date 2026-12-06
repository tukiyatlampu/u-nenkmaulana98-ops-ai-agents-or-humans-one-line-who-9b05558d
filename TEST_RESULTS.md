# Test results

Local run, 2026-12-06 (Node v24.22.1), zero errors:

```text
$ MAKEFUN_OUTPUT_DIR=/tmp/ah/out1 node main.ts
Wrote 147 characters to /tmp/ah/out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/ah/out2 node main.ts
Wrote 147 characters to /tmp/ah/out2/entry.txt
$ cmp /tmp/ah/out1/entry.txt /tmp/ah/out2/entry.txt
BYTE-IDENTICAL
$ stat -c '%a %s' /tmp/ah/out1/entry.txt
644 147
$ cat /tmp/ah/out1/entry.txt
Humans earn more by 2027: priced at 1% of a human, agents can take 99% of the work and still split less money than the humans who keep the last 1%.
```

Checks verified:

- Two runs byte-identical (deterministic), mode 0644, 147 bytes.
- Gate: 147 characters is inside 1–280; single line; not
  whitespace-only.
- Brief: side picked in the opening clause, one sentence, no links
  (validated in code; the program throws before writing if any check
  fails).
- Arithmetic in the line: 99% of work at 1% price = 0.0099 of the
  original pool; the last 1% at full price = 0.01 — agents split less.
