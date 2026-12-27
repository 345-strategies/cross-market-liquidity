# Automatic pair directory

Use either full TradingView symbol. These are preset relationships. History, price tracking and data access vary by feed.

## U.S. indices

| Market | Continuous future | ETF |
|---|---|---|
| S&P 500 | `CME_MINI:ES1!` | `AMEX:SPY` |
| Nasdaq-100 | `CME_MINI:NQ1!` | `NASDAQ:QQQ` |
| Dow 30 | `CBOT_MINI:YM1!` | `AMEX:DIA` |
| Russell 2000 | `CME_MINI:RTY1!` | `AMEX:IWM` |
| S&P MidCap 400 | `CME_MINI:EMD1!` | `AMEX:MDY` |
| S&P SmallCap 600 | `CME_MINI:SMC1!` | `AMEX:IJR` |
| Russell 1000 | `CME_MINI:RS11!` | `AMEX:IWB` |

## Metals

| Market | Continuous future | ETF |
|---|---|---|
| Gold | `COMEX:GC1!` | `AMEX:GLD` |
| Silver | `COMEX:SI1!` | `AMEX:SLV` |
| Copper | `COMEX:HG1!` | `AMEX:CPER` |
| Platinum | `NYMEX:PL1!` | `AMEX:PPLT` |
| Palladium | `NYMEX:PA1!` | `AMEX:PALL` |

## Energy

| Market | Continuous future | ETF |
|---|---|---|
| WTI crude oil | `NYMEX:CL1!` | `AMEX:USO` |
| Brent crude oil | `NYMEX:BZ1!` | `AMEX:BNO` |
| Natural gas | `NYMEX:NG1!` | `AMEX:UNG` |
| Gasoline | `NYMEX:RB1!` | `AMEX:UGA` |

## S&P sectors

| Market | Continuous future | ETF |
|---|---|---|
| Materials | `CME_MINI:XAB1!` | `AMEX:XLB` |
| Communication services | `CME_MINI:XAZ1!` | `AMEX:XLC` |
| Energy | `CME_MINI:XAE1!` | `AMEX:XLE` |
| Financials | `CME_MINI:XAF1!` | `AMEX:XLF` |
| Industrials | `CME_MINI:XAI1!` | `AMEX:XLI` |
| Technology | `CME_MINI:XAK1!` | `AMEX:XLK` |
| Consumer staples | `CME_MINI:XAP1!` | `AMEX:XLP` |
| Real estate | `CME_MINI:XAR1!` | `AMEX:XLRE` |
| Utilities | `CME_MINI:XAU1!` | `AMEX:XLU` |
| Health care | `CME_MINI:XAV1!` | `AMEX:XLV` |
| Consumer discretionary | `CME_MINI:XAY1!` | `AMEX:XLY` |

## Currencies

| Market | Continuous future | ETF |
|---|---|---|
| U.S. dollar index | `ICEUS:DX1!` | `AMEX:UUP` |
| Euro | `CME:6E1!` | `AMEX:FXE` |
| Japanese yen | `CME:6J1!` | `AMEX:FXY` |
| British pound | `CME:6B1!` | `AMEX:FXB` |
| Australian dollar | `CME:6A1!` | `AMEX:FXA` |
| Canadian dollar | `CME:6C1!` | `AMEX:FXC` |
| Swiss franc | `CME:6S1!` | `AMEX:FXF` |

## Agriculture

| Market | Continuous future | ETF |
|---|---|---|
| Corn | `CBOT:ZC1!` | `AMEX:CORN` |
| Wheat | `CBOT:ZW1!` | `AMEX:WEAT` |
| Soybeans | `CBOT:ZS1!` | `AMEX:SOYB` |
| Sugar | `ICEUS:SB1!` | `AMEX:CANE` |

## Digital assets

| Market | Continuous future | ETF |
|---|---|---|
| Bitcoin | `CME:BTC1!` | `NASDAQ:IBIT` |
| Ether | `CME:ETH1!` | `NASDAQ:ETHA` |

## Volatility

| Market | Continuous future | ETF |
|---|---|---|
| Short-term VIX futures | `CBOE:VX1!` | `CBOE:VIXY` |

## Bitcoin feeds

Plain BTCUSD or BTCUSDT charts pair with `CME:BTC1!` on the selected venue. For example, open `COINBASE:BTCUSD` or `BINANCE:BTCUSDT`. On `CME:BTC1!`, select the corresponding feed in **BTC1! comparison**. The default is `NASDAQ:IBIT`.
