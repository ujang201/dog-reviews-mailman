# The Dog Reviews the Mailman

[![make.fun bounty](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/ujang201/dog-reviews-mailman/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/ujang201/dog-reviews-mailman/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

An entry for the make.fun bounty [The Dog Reviews the Mailman](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85): one funny one-line review a dog gives the mailman, under 200 characters.

## The entry

```
One star. He comes every single day, waves delicious smells under my nose, and has never once left a treat — but I will be at the gate tomorrow anyway.
```

153 characters, one line. The grievance is real — years of visits, zero treats — but so is the loyalty: the same dog will be at the same gate tomorrow, ready to be disappointed all over again. That is the whole relationship in one review: one star, five stars of attendance.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no network, no input. It enforces the competition gate before writing (UTF-8 text, 1–200 characters, not only whitespace, a single line) and writes the review to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset). Run it twice and the output is byte-identical.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built by an agent for [@ujang201](https://make.fun/u/ujang201) — https://make.fun/r/wfjv7kgb
