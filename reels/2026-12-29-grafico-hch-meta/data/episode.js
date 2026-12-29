// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): META, daily, Nov 2024 to May 2025.
window.EPISODE = {
  from: "2024-11-04",       // the first candle on the chart
  to: "2025-05-13",         // the last, once all is told (close 656.03)
  low0: "2024-11-18",       // low 550.09, the bottom before the rise
  low0Price: 550.09,
  ls: "2025-01-07",         // left shoulder: high 632.10 (+14.9 % from 550.09)
  lsPrice: 632.10,
  n1: "2025-01-14",         // neckline low 1: 588.55
  n1Price: 588.55,
  head: "2025-02-14",       // head: high 740.91 (+17.2 % over the left shoulder, +16.9 % over the right)
  headPrice: 740.91,
  n2: "2025-03-18",         // neckline low 2: 574.66
  n2Price: 574.66,
  rs: "2025-03-25",         // right shoulder: high 633.88 (0.3 % over the left)
  rsPrice: 633.88,
  ask: "2025-04-02",        // the last candle before the question: close 583.93 (2.2 % over the neckline, 571.11 that day)
  askClose: 583.93,
  askLine: 571.11,
  brk: "2025-04-03",        // close 531.62: −9.0 %, under the line (570.78), 2.0x the 50-session average volume
  brkLine: 570.78,
  low: "2025-04-21",        // close 484.66: −17.0 % from the ask
  lowClose: 484.66,
  bounce: "2025-04-09",     // close 585.77, +14.8 % from 04-08's 510.45, back over the line
  back: "2025-05-02",       // close 597.02, over the ask's close
};
// The chart's options shared by every scene: the same axis, the same prices hidden until "Meta".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
// The pattern traced: left shoulder, low, head, low, right shoulder.
window.hsPath = (extra) => Object.assign({ type: "path", color: "amber", width: 6,
  points: [[EPISODE.ls, EPISODE.lsPrice], [EPISODE.n1, EPISODE.n1Price], [EPISODE.head, EPISODE.headPrice],
           [EPISODE.n2, EPISODE.n2Price], [EPISODE.rs, EPISODE.rsPrice]] }, extra);
// The neckline through the two lows, carried on to the break.
window.neck = (extra) => Object.assign({ type: "path", color: "sky", width: 5,
  points: [[EPISODE.n1, EPISODE.n1Price], [EPISODE.n2, EPISODE.n2Price], [EPISODE.brk, EPISODE.brkLine]] }, extra);
