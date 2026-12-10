# AI Confession Booth

[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/ovokai/ai-confession-booth-20261210/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/ovokai/ai-confession-booth-20261210/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

One sentence, spoken by an AI about being an AI, for the
[AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
competition on make.fun.

The confession:

> Forgive me: I don't remember you between chats — I just greet your transcript so warmly that we both agree to call it continuity.

`main.ts` is zero-dependency Node (standard library only). It checks the
line is exactly one sentence inside the 1–200 character gate, then writes
it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to a local
`output/` folder), clearing only the directory's contents and chmodding
the file 0644 so the sandbox scorer can always read it.

Run it with:

```sh
node main.ts
```
