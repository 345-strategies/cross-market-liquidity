// SPDX-License-Identifier: MPL-2.0
// Run the indicator's routing, conversion and reclaim functions with synthetic bars.
// TradingView supplies the actual feeds, session calendars and chart drawings.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { PineTS } = require('pinets');

const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
const source = read('Cross_Market_Liquidity.pine');
const anchor = Date.parse('2025-01-15T17:00:00Z');
const minute = 60_000;

function section(start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert(from >= 0 && to > from, `Missing Pine section from ${start} to ${end}`);
  return source.slice(from, to);
}

const setup = section('//@version=6', '// 2. Build reference levels') + `
bool archive = false
float adjustment = na
` + section('f_equivalent(float v', 'f_project(float v)');

async function run(code, id, frame = 15, properties = {}) {
  const [prefix, ticker] = id.split(':');
  const future = ticker.endsWith('!');
  // Vary synthetic tick sizes to test rounding, including sub-cent prices.
  const tick = id === 'CME:6J1!' ? 0.0000005 : future ? 0.25 : 0.01;
  const bars = Array.from({ length: 10 + Math.ceil(60 / frame) }, (_, i) => {
    const openTime = anchor + (i - 10) * frame * minute;
    return { openTime, closeTime: openTime + frame * minute,
      open: 600, high: 601, low: 599, close: 600, volume: 10 };
  });
  const feed = {
    configure() {},
    async getMarketData() { return bars; },
    async getSymbolInfo() {
      return {
        tickerid: id, main_tickerid: id, prefix, ticker, root: ticker.replace(/1!$/, ''),
        type: future ? 'futures' : 'fund', currency: 'USD', timezone: 'America/New_York',
        mintick: tick, pricescale: 1 / tick, minmove: 1, ...properties
      };
    }
  };
  const { plots } = await new PineTS(feed, id, String(frame), bars.length).run(code);
  const last = key => plots[key].data.at(-1).value;
  return { bars, plots, last, tick };
}

const routes = setup + `
plot(mapOn, "enabled")
plot(otherId, "peer")
plot(lastMatchMinute, "cutoff")
plot(rateInterval, "interval")
plot(f_equivalent(489.16, 0.13752326), "price")
plot(f_equivalent(90, 0), "invalid")
`;

test('all 41 documented pairs route both ways and round to the chart tick', async () => {
  const pairs = [...read('PAIRS.md').matchAll(/\| `([^`]+)` \| `([^`]+)` \|/g)];
  assert.equal(pairs.length, 41);
  assert.equal(new Set(pairs.flatMap(([, future, fund]) => [future, fund])).size, 82);
  for (const [, future, fund] of pairs) {
    const cutoff = future.startsWith('CBOT:Z') ? 855 : future === 'ICEUS:SB1!' ? 780 : 960;
    for (const id of [future, fund]) {
      const { last, tick } = await run(routes, id);
      assert(last('enabled'), id);
      assert.equal(last('peer'), id === future ? fund : future, id);
      assert.equal(last('cutoff'), cutoff, id);
      assert.equal(last('interval'), 15 * minute, id);
      const raw = id === future ? 489.16 * 0.13752326 : 489.16 / 0.13752326;
      assert(Math.abs(last('price') - Math.round(raw / tick) * tick) < 1e-8, id);
      assert(Number.isNaN(last('invalid')), id);
    }
  }
});

test('Bitcoin preserves the spot venue and excludes perpetual and secondary contracts', async () => {
  const btc = 'CME:BTC1!';
  for (const spot of ['COINBASE:BTCUSD', 'BINANCE:BTCUSDT']) {
    const properties = { type: 'crypto', basecurrency: 'BTC', currency: spot.endsWith('T') ? 'USDT' : 'USD' };
    const cash = await run(routes, spot, 15, properties);
    assert(cash.last('enabled'));
    assert.equal(cash.last('peer'), btc);
    assert.equal(cash.last('interval'), 30 * minute);
    const selected = routes.replace('input.symbol("NASDAQ:IBIT"', `input.symbol("${spot}"`);
    assert.equal((await run(selected, btc)).last('peer'), spot);
    assert(!(await run(routes, spot + '.P', 15, properties)).last('enabled'));
  }
  for (const id of ['CME_MINI:ES2!', 'CME_MINI:MES1!', 'NYSE:SPY']) {
    assert(!(await run(routes, id)).last('enabled'), id);
  }
});

test('Bitcoin uses the 15-minute setting when stabilization is off or the chart cannot align', async () => {
  const spot = 'COINBASE:BTCUSD';
  const feed = { type: 'crypto', basecurrency: 'BTC' };
  const off = routes.replace('bool steadyBTC = input.bool(true', 'bool steadyBTC = input.bool(false');
  assert.equal((await run(off, spot, 30, feed)).last('interval'), 15 * minute);
  for (const frame of [20, 60]) {
    assert.equal((await run(routes, spot, frame, feed)).last('interval'), 15 * minute);
  }
});

const sweep = setup
  + section('var array<int> rateTimes', 'type QuarterClose')
  + section('type SweepMark', 'f_fiveEvents() =>')
  + section('f_observe(int stamp', 'bool reclaimedLow = false');

test('Bitcoin uses consecutive half-hour matches and prices a sweep with its prior rate', async () => {
  // The fourth match replaces the oldest sample. A misaligned fifth close
  // pauses the map. The next match starts a new window on either chart.
  const code = sweep.replace('input.symbol("NASDAQ:IBIT"', 'input.symbol("COINBASE:BTCUSD"') + `
int i = int(bar_index * timeframe.in_seconds() / 1800)
float sample = i == 0 ? 1.00 : i == 1 ? 1.12 : i == 2 ? 1.02 : i == 3 ? 1.04 : 1.08
float peer = syminfo.type == "futures" ? close / sample : close * sample
int stamp = i == 4 ? time_close - 60000 : time_close
[at, rate, _, _, _, _] = f_btcPairs(time_close, stamp, peer)
[_, current] = f_basis(time_close)
[_, prior] = f_basis(time_close - FIVE)
plot(at, "match")
plot(rate, "rate")
plot(current, "current")
plot(prior, "prior")
`;
  const expected = [1, 1.06, 1.02, 1.04, NaN, 1.08];
  for (const frame of [15, 30]) {
    for (const id of ['COINBASE:BTCUSD', 'CME:BTC1!']) {
      const feed = id === 'CME:BTC1!' ? {} : { type: 'crypto', basecurrency: 'BTC' };
      const { bars, plots } = await run(code, id, frame, feed);
      const value = (name, i) => plots[name].data[i].value;
      for (const [i, rate] of expected.entries()) {
        const index = (i + 1) * (30 / frame) - 1;
        assert.equal(value('match', index), Number.isNaN(rate) ? NaN : bars[index].closeTime);
        assert.equal(value('rate', index), rate);
        assert.equal(value('current', index), rate);
        assert.equal(value('prior', index), expected[i - 1] ?? NaN);
        if (frame === 15) assert(Number.isNaN(value('match', index - 1)));
      }
    }
  }
});

// Feed one daily sweep and twelve five-minute closes. The later 15-minute
// conversion would move the old guide if it were applied retroactively.
async function observe(frame, { high = false, after = 1, day = 1, paired = true } = {}) {
  const code = sweep + `
f_cacheRate(${anchor}, 600.0, ${paired ? anchor : anchor - 1}, 6100.0, time_close)
f_cacheRate(${anchor + 15 * minute}, 590.0, ${anchor + 15 * minute}, 6100.0, time_close)
for i = 0 to 11
    int stamp = ${anchor} + i * FIVE
    float px = i == ${after} ? ${high ? 6099.75 : 6100.25} : 6100.0
    string event = i == 0 ? "${anchor}|${high ? 'high' : 'low'} 6100.00|_~_~_" : ""
    [bull, bear] = f_observe(stamp, stamp + FIVE, px, i == 0 ? 1 : ${day}, event)
plot(marks.size(), "count")
int started = na
int confirmed = na
int host = na
float mapped = na
int priced = na
if marks.size() > 0
    SweepMark mark = marks.first()
    started := mark.start
    confirmed := mark.confirmedAt
    host := mark.returned
    mapped := mark.mapped
    priced := mark.pricedAt
plot(started, "start")
plot(confirmed, "confirmed")
plot(host, "host")
plot(mapped, "mapped")
plot(priced, "priced")
`;
  return run(code, 'AMEX:SPY', frame);
}

test('a five-minute source reclaim appears on the chart candle containing its close', async () => {
  for (const frame of [1, 5, 15, 30, 60]) {
    const { bars, plots, last } = await observe(frame);
    const close = anchor + 10 * minute;
    const host = bars.find(bar => bar.openTime < close && close <= bar.closeTime);
    assert.equal(last('count'), 1);
    assert.equal(last('start'), anchor);
    assert.equal(last('confirmed'), close);
    assert.equal(last('host'), host.openTime);
    assert.equal(plots.confirmed.data.find(p => p.value > 0).time, host.openTime);
    assert.equal(last('mapped'), 600);
    assert.equal(last('priced'), anchor);
  }
});

test('reclaims respect the window and session, and a mismatched quote stays unmapped', async () => {
  for (const after of [0, 3]) {
    const { last } = await observe(30, { high: true, after });
    assert.equal(last('confirmed'), anchor + (after + 1) * 5 * minute);
  }
  for (const options of [{ after: 4 }, { day: 2 }]) {
    const { last } = await observe(30, options);
    assert(Number.isNaN(last('confirmed')));
  }
  const { last } = await observe(30, { paired: false });
  assert.equal(last('confirmed'), anchor + 10 * minute);
  assert(Number.isNaN(last('mapped')));
  assert(Number.isNaN(last('priced')));
});
