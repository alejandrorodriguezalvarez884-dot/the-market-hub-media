// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): TSLA, daily, 2022, adjusted for the 3-for-1 split of
// 25 August 2022.
window.EPISODE = {
  from: "2022-06-01",       // the first candle on the chart
  to: "2022-10-31",         // the last, once all is told
  low0: "2022-06-16",       // low 208.69, the bottom before the rise
  low0Price: 208.69,
  top1: "2022-08-16",       // the first peak: high 314.67 (+50.8 % from 208.69)
  top1Price: 314.67,
  trough: "2022-09-06",     // the lowest point between the peaks: low 265.74 (−15.5 % from 314.67): the support
  support: 265.74,
  top2: "2022-09-21",       // the second peak: high 313.80 (0.3 % under the first), 25 sessions later
  top2Price: 313.80,
  ask: "2022-09-28",        // the last candle before the question: close 287.81 (−8.3 % from 313.80; 8.3 % above the support)
  askClose: 287.81,
  brk: "2022-09-30",        // the first close under the support: 265.25 (0.2 % under 265.74)
  brkClose: 265.25,
  gap: "2022-10-03",        // close 242.40, −8.6 % in a day
  low: "2022-10-14",        // close 204.99: −28.8 % from the ask, −22.9 % under the support
  lowClose: 204.99,
  bounce: "2022-10-25",     // close 222.42, +5.3 % from 10-24's 211.25
};
// The chart's options shared by every scene: the same axis, the same prices hidden until "Tesla".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
// The two tops traced as an M: peak, trough, peak.
window.mPath = (extra) => Object.assign({ type: "path", color: "amber", width: 6,
  points: [[EPISODE.top1, EPISODE.top1Price], [EPISODE.trough, EPISODE.support], [EPISODE.top2, EPISODE.top2Price]] }, extra);
