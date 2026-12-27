# Cross-Market Liquidity Levels & Sweeps - ES/SPY, NQ/QQQ

**Cross LIQ** · [Open on TradingView](https://www.tradingview.com/script/ze4M6eSX-Cross-Market-Liquidity-Levels-Sweeps-ES-SPY-NQ-QQQ/) · [Pine Script v6](Cross_Market_Liquidity.pine) · [Supported pairs](PAIRS.md) · [Changelog](CHANGELOG.md)

An overnight ES low can be missing from a regular-hours SPY chart. On ES, a SPY session high can be easy to miss inside the wider futures range. Cross LIQ places each market’s levels on the other chart and marks when the market that formed a level sweeps or reclaims it.

The indicator supports **41 futures and ETF pairs** including ES/SPY, NQ/QQQ, RTY/IWM, GC/GLD and CL/USO. It also pairs CME Bitcoin futures with BTCUSD and BTCUSDT spot feeds. Each market keeps its own price history and session clock.

## Install

Open the [public script by SpinTrades](https://www.tradingview.com/script/ze4M6eSX-Cross-Market-Liquidity-Levels-Sweeps-ES-SPY-NQ-QQQ/) and select **Use on chart**. To work with a local copy, paste [Cross_Market_Liquidity.pine](Cross_Market_Liquidity.pine) into a new indicator in TradingView’s Pine Editor, save it and select **Add to chart**. The script has no external Pine library imports.

If the lines move independently when you zoom, open **Cross LIQ → Pin to scale** and select the same price scale as the chart symbol. [TradingView’s scale guide](https://www.tradingview.com/support/solutions/43000775579-indicator-moves-separately-or-is-not-attached-to-the-price/) shows the available choices. Dashed labels display the other market’s original price. Hover over one to see the equivalent chart price.

## Start with SPY and ES

1. For the published example, use standard 30-minute candles on `AMEX:SPY` with regular hours and dividend adjustment off.
2. Keep the default indicator settings, use the same price scale as SPY and leave space to the right for labels.
3. Use electronic hours on `CME_MINI:ES1!`. On the SPY chart, match the futures chart’s **B-ADJ** setting. The default is on.
4. Hover over a dashed label. Its price is in ES points and its height is in SPY dollars. Enable **Compare source prices** to see each market’s selected levels.

Suppose an ES daily low of 5,900 maps to 590.00 on SPY. A print of 589.98 on SPY alone leaves the ES level intact. ES at 5,900.00 is an exact touch. ES at 5,899.75 breaks that low. If a qualifying five-minute ES candle closes back above 5,900, an up triangle marks the chart candle containing that close.

**Reclaim triangles are not trade signals.** They identify a five-minute close back across a swept level. They do not predict the next move. **Show reclaim triangles** is on by default. Switch it off to hide only these markers. The time remains in the sweep tooltip and reclaim alerts remain available. Set the reclaim window to zero to disable reclaim tracking.

## Read the overlay

| Mark | Meaning |
|---|---|
| Solid / faded | Active chart level / a retained level that was taken |
| Dashed, extending right | Active paired level at its current estimated chart price |
| Short dashed guide | Paired sweep priced using an eligible rate from before the sweep bar |
| Unmapped | The paired sweep has no eligible conversion. Its caption is placed at the chart wick. |
| Swing / D / W / M | Swing or daily-leg structure / daily / weekly / monthly |
| x2, x3, … | Grouped swing points. These counts do not measure volume or order size. |
| NEXT / THEN | Nearest / farther levels on the side that broke the previous four-hour range. Applies below four hours when only one side has broken. |
| + GAP | A pool bordering an open gap, with shading behind it |
| Gap low / Gap high | Confirmed running session low after a gap up / high after a gap down, on this chart only. |
| Gold line | Prior close after a qualifying session gap. Touch fills it. This guide does not trigger a sweep. |
| Up / down triangle | The paired market closed above a swept low / below a swept high on its five-minute clock. Hover for Eastern time. |

The default reclaim window includes the break candle and three more five-minute intervals in the same trading day. A 10:15 close belongs to the 10:10 candle on a five-minute chart and the 10:00 candle on a thirty-minute chart. The last candle can change while it is open.

## Opening gaps

**Show gap low and high on this chart** is on by default on standard intraday charts whenever the chart symbol's levels are enabled. It uses the same minimum opening gap as the gold fill guides (default 10% of the previous daily ATR), with its own visibility switch. Equity calculations use regular hours. A continuous midnight transition without a session break does not qualify.

After a gap up, the low stays hidden until a later 15-minute candle closes above the high of the candle that made the session low. After a gap down, a later 15-minute close below the low of the candle that made the session high confirms the high. An equal touch leaves the original candidate intact. A new extreme clears the line and must qualify again. The previous close being reached or the session changing clears it. The line starts at the extreme once confirmed. Hover for the formation and confirmation times. At the same tick as an existing chart level the labels combine.

This reference is local to the chart symbol. It does not consume a ranked slot, change the paired market's sweeps or create an alert. The gold line remains the prior close. The separate + GAP tag still identifies pools beside open gaps.

## Pairing and price scale

The [pair directory](PAIRS.md) lists all 41 built-in relationships. Only one comparison is loaded at a time. Use **Chart only** on an unpaired symbol. For a custom ETF use a same-direction USD fund with overlapping trading hours and its continuous 1! future. The script checks symbol types. It cannot establish that the instruments track one another. Avoid inverse or leveraged products.

On an exact BTCUSD or BTCUSDT ticker, the venue on the chart pairs with CME:BTC1!. On the futures chart choose the same venue in **BTC1! comparison**. The default there is NASDAQ:IBIT. Perpetual suffixes are excluded. A separate ratio is measured for the chosen feed.

- For ETF pairs the default ratio is the futures close divided by the fund close at a shared 15-minute timestamp. Divide a futures level by the ratio on the fund chart. Multiply in the other direction. The result rounds to the chart tick.
- **Stabilize Bitcoin spot levels with 30m closes** is on by default for BTCUSD and BTCUSDT paired with CME Bitcoin futures, in either direction. On intervals that divide 30 minutes evenly (including 1m, 5m, 15m and 30m), the script samples the two confirmed closes on the hour and half hour. It uses the middle of the last three consecutive futures-to-spot ratios, the average of two during warm-up, or the single available ratio after a gap. A missing half-hour match pauses the map until a fresh match. A sweep guide uses only samples available before the break.
- This filter reduces the effect of a single unusual close but can lag a real change in the futures premium. The original price on the label and the source market's sweep and reclaim tests are independent of this filter. Turn stabilization off to use the 15-minute settings. Other intervals and BTC1!/IBIT keep the 15-minute settings.
- On an eligible dated replay, subtract the verified adjustment from the adjusted futures level before dividing by the dated ratio. Hover for the contract and offset.
- **Held** means a final common ETF-session rate is being reused. The four-day cutoff is a maximum. A missing new session match can stop it earlier. Bitcoin comparisons using BTCUSD or BTCUSDT require fresh data. IBIT follows ETF hours.
- **Smooth 15m conversion** uses the median of up to three matches when Bitcoin stabilization is inactive. Leave this separate setting off for reproducible replay steps. Rolling funds, stale prices and different sessions can all move the estimate.

## Detection and timing

The hourly engine confirms a swing against two completed hourly bars on each side. It groups nearby points and runs of rising lows or falling highs. The default chain spacing is 10% of the prior completed daily 14-period average true range. The default reach for swing pools is four such ranges. Each market also tracks daily legs and unswept daily, weekly and monthly extremes. Higher timeframes win when nearby candidates merge. By default, each side shows up to three pools and may include an additional weekly or monthly level.

Historical placement is retrospective. A line can start at the older candle that formed the level. A sweep guide can start up to six chart bars before the sweep. A triangle requires the five-minute source close. These positions alone cannot reconstruct what was visible at an earlier time. Only retained events are shown. Multiple breaks on one side of a source bar can collapse to the most distant crossed level for that timeframe.

All six alert conditions concern the paired market. The first five cover any D/W/M sweep, individual daily, weekly or monthly sweeps and swing sweeps. The sixth covers a D/W/M reclaim. Select **Once Per Bar Close** to wait for a chart close. Sweep alerts can occur without a conversion or visible marker. Reclaims require higher-timeframe pools, sweep markers, a nonzero retained count and a positive window. **Gap only** filters eligible markers and reclaims. When a chart is closed, it cannot issue a contemporaneous alert for each event on the other market.

## Replay and limits

Use standard time-based candles through one day. Prefer 5, 15, 30 or 60 minutes for comparisons. On larger or irregular intervals, missing source bars and different session boundaries can change timing or leave early breaks unmapped. A data subscription or sufficient history for both symbols is necessary. The overlay infers potential liquidity from candles and has no order-book feed.

Older SPY, QQQ, IWM and DIA replays can verify ES, NQ, RTY and YM respectively. Use regular ETF hours, **Match B-ADJ** on and an initial cursor more than 65 calendar days back. Eligible intervals are 1–5 minutes, 10 minutes and multiples of 15 minutes through 240 minutes. Other cases use continuous prices.

The dated path checks a completed four-hour bar against the continuous series and the quarter at the cursor or the next quarter. It requires a unique OHLCV and time match, a consistent adjustment, a session-open check, hourly warm-up and complete intraday inputs. The rate resets on a contract or adjustment change. An opening wait for the first common close is possible. Restart replay if you move beyond both loaded quarters.

The dated calculation waits for the futures opening hour to finish. It compares the dated opening and closing prints with both continuous feeds, carries the staged five-minute range into the calculation and checks individual bars for gap fills. A split session needs the same validation at the restart. Overnight swing grouping during that first hour can differ from processing each candle immediately. The paired levels and conversion update together when the ETF bar is confirmed. A paused replay can still show the previous close until the next step. Check the timestamp next to the ratio. A forming candle can keep the prior verified set when the session, contract and offset are continuous. There can be a wait after a break or a roll.

The exchange session's last hourly bar finalizes the daily list. A thin feed missing that bar may omit a daily reference. The ETF cursor bounds replay work. It does not determine which contract wins the price and volume comparison.

Up to 28 calendar days of recent events are rebuilt at startup in dated mode. Structural levels can be older. There is no guaranteed earliest date. Deep replays may hit platform resource limits. If the conversion timestamp is ahead of the chart, let the chart reload and restart the replay at that date. If paired data remains unavailable, **Chart only** keeps the chart calculation separate.

## Verify a change

Use standard candles, matching sessions and the same back-adjustment settings on both charts. For a single-close comparison, turn off both smoothing options and compare at a shared, closed 15-minute bar.

1. Divide the futures close by the ETF close. Check that the Data Window conversion matches. A futures level of 5,900 at a ratio of 10 should sit at 590.00 on the ETF. Reverse the calculation on the futures chart. For a verified dated replay, first remove the adjustment shown in the tooltip.
2. Step through a break on the source chart. A touch leaves the level active. A wick through it retires the level, even if the other market misses the estimate. Check that a later change in the rate leaves the old sweep guide in place.
3. Compare a reclaim on five- and thirty-minute charts. The containing candle can have a different start time. Compare the source close in the tooltip.
4. Toggle **Show reclaim triangles**. Confirm only the triangles change. Switch to **Chart only**. Paired levels, paired markers and the conversion should disappear. The chart’s own price levels should stay in place.
5. On a 30-minute BTCUSD chart with stabilization on, record the futures close divided by the spot close for three consecutive matched bars. Compare the middle value after sorting with the Data Window. Step forward and reload at the same confirmed timestamp to compare the results.

## Automated tests

With Node.js and npm installed, run these commands from the repository root.

```sh
npm --prefix tests ci
npm --prefix tests test
```

The tests run sections of the released Pine source with PineTS and synthetic candles. They check pair selection in both directions, chart tick rounding, the Bitcoin median and its reset after a missed match, pre-sweep pricing and the placement of reclaim markers across timeframes. Use the chart checks above to verify live data, rendering and Bar Replay.

## Publication and license

[TradingView.txt](TradingView.txt) contains the original listing description. [TradingView-1.1.txt](TradingView-1.1.txt) contains the published Bitcoin update in TradingView BBCode. The [changelog](CHANGELOG.md) links the release to its source tag.

Copyright © 2026 SpinTrades. Licensed under the [Mozilla Public License 2.0](LICENSE).

For charting and study only. Not financial advice.
