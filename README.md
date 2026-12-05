# Bitcoin Closing Price on 7 December

One exact Bitcoin price call and one sentence of reasoning for the
[make.fun bounty](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2):
the Binance BTC/USDT daily close on 7 December 2026.

[![Bitcoin Closing Price on 7 December](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/toirant/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/toirant/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

## The entry

`main.ts` writes one short text to `/output/entry.txt`: one exact
Bitcoin price in USD for the Binance BTC/USDT daily close on
7 December 2026, plus one sentence of concrete reasoning naming the
levels behind that number.

The call is grounded on the live market at build time (6 December
2026, ~00:00 WAT): BTC/USDT was trading near $42,860, down about
6.8% in 24 hours after a flush to an intraday low of $40,703, with
the 4 December daily low at $42,500.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` and validates it first: 1–240
characters, not only whitespace, exactly one price call and exactly
one reasoning sentence.
