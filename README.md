# The World Today — 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/kaamuhdi/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/kaamuhdi/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image summing up the world's news of **Thursday 3 December 2026**,
drawn as a newspaper front page:

- **Main story — Kim Jong Un arrives in Beijing:** North Korea's leader
  reaches Beijing by armoured train for his first state visit to China in
  15 years, for summit talks with Xi Jinping.
- **Warren Buffett dies at 96:** the Berkshire Hathaway legend, 1930–2026.
- **7.5 quake strikes Alaska:** tsunami warning for the Aleutian Islands.
- **Also today:** Michael Caine dies at 93; Israeli strike kills two MSF
  staff in Gaza; Brent crude tops $96; Oxford's word of the year is
  "slopaganda".

The image (`entry.png`, 1024×1024, under 1 MiB) was drawn procedurally
with Python/PIL from verified news reports of the day — no stock photos,
no copied artwork. `main.ts` simply copies it to `/output/entry.png`;
it uses no network and writes identical bytes on every run.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png
```
