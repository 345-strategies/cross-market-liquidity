# Changelog

## 1.2 (2026-12-29)

[Source at tv-CrossLIQ-v1.2](https://github.com/345-strategies/cross-market-liquidity/blob/tv-CrossLIQ-v1.2/Cross_Market_Liquidity.pine) · [TradingView update](TradingView-1.2.txt)

- Fixed a memory limit error reproduced on Binance BTCUSDT 1H. The paired feed now omits timestamps used only to draw the chart’s own lines.
- Rank paired levels for display near the chart’s replay cursor while continuing to track pools, gaps and sweeps across the full calculation history.
- Skip extra matching work when the latest 15-minute closes already align and smoothing is off. Existing settings, lookbacks, alert conditions and Bitcoin stabilization are unchanged.

## 1.1 (2026-12-27)

[Source at tv-CrossLIQ-v1.1](https://github.com/345-strategies/cross-market-liquidity/blob/tv-CrossLIQ-v1.1/Cross_Market_Liquidity.pine)

- Stabilize projections between CME Bitcoin futures and BTCUSD or BTCUSDT on chart intervals that divide 30 minutes evenly. Both directions use up to three consecutive confirmed half-hour ratios. A missing match pauses projection and restarts the window.
- Apply the same calculation to the last eligible match before a sweep. Source prices, sweep and reclaim rules, and ETF conversion settings stay unchanged.
- To use the previous conversion on Bitcoin spot pairs, disable **Stabilize Bitcoin spot levels with 30m closes**.
- Share the high and low calculations for swing points, daily references, gaps, and weekly and monthly levels to fit the Pine compiler limit.

## 1.0 (2026-12-27)

First public release by SpinTrades under the Mozilla Public License 2.0.

[TradingView listing](https://www.tradingview.com/script/ze4M6eSX-Cross-Market-Liquidity-Levels-Sweeps-ES-SPY-NQ-QQQ/) · [Source at tv-CrossLIQ-v1.0](https://github.com/345-strategies/cross-market-liquidity/blob/tv-CrossLIQ-v1.0/Cross_Market_Liquidity.pine)

- Map levels in either direction for [41 futures and ETF pairs](PAIRS.md), plus Bitcoin spot feeds and CME Bitcoin futures.
- Track hourly swings and daily, weekly and monthly extremes independently on both markets. Only the originating market can sweep its own level.
- Convert active levels using matching 15-minute closes. Keep a swept level’s guide at its historical estimate.
- Mark five-minute reclaims with optional triangles, enabled by default. Six alert conditions cover paired sweeps and reclaims.
- Show opening gap fills and confirmed session highs or lows while a gap remains open.
- Verify dated futures contracts in eligible historical replays on SPY, QQQ, IWM and DIA.

The TradingView source and `Cross_Market_Liquidity.pine` share the same SHA-256 digest after restoring normal spaces and LF line endings in the displayed code.

```text
e43a03f9be7dfe64b89741d72d3365e456d6cc9ff3e7735c800fed81854483c8
```
