[![make.fun bounty](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/fulede9394/makefun-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/fulede9394/makefun-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

A laptop, down to its last percent of battery, gets one line to explain itself before it goes dark:

> I kept all 47 of your tabs alive on one percent for three hours out of pure spite — consider this my resignation.

## How to run

`main.ts` (Node 22, standard library only) writes the excuse to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the entry before writing it: one line, 1 to 200
characters, not only white space.

## Bounty

[The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
