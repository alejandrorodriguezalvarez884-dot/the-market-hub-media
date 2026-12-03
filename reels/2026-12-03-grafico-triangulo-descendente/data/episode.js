// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): META, daily, 2022.
window.EPISODE = {
  from: "2022-05-02",       // the first candle on the chart
  to: "2022-10-21",         // the last, once all is told
  top0: "2022-05-04",       // high 224.30: where the fall before starts
  low1: "2022-06-23",       // low 154.25 (−31.2 % from 224.30): the floor's first touch
  low2: "2022-07-01",       // low 155.00
  top1: "2022-07-21",       // high 183.85
  low3: "2022-07-28",       // low 154.85
  top2: "2022-08-11",       // high 183.10
  low4: "2022-08-30",       // low 155.91 (the four lows within 1.1 %)
  ask: "2022-09-12",        // high 171.39 (−6.4 % from 183.10), close 168.96 (+9.5 % over 154.25): the question
  brk: "2022-09-13",        // close 153.13 (−9.4 %), 44.4 M shares = 2.0 × the 20-session average (21.9 M); S&P 500 −4.3 %
  bottom: "2022-10-14",     // close 126.76: −25.0 % from 168.96; no close over 154.25 up to 21 Oct (highest 151.47, 14 Sep)
  line: 154.25,             // the floor: the lowest of the four lows
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
