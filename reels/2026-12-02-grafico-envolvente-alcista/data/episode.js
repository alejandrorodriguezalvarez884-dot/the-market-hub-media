// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): QCOM, daily, 2022.
window.EPISODE = {
  from: "2022-01-03",       // the first candle on the chart
  to: "2022-03-25",         // the last, once all is told
  top1: "2022-01-05",       // high 193.58
  low1: "2022-01-28",       // low 157.38 (−18.7 % from 193.58)
  top2: "2022-02-03",       // high 192.10, after the rebound
  red: "2022-02-23",        // the red candle: open 166.65, close 161.62
  ask: "2022-02-24",        // the engulfing candle and the question: open 156.89 (2.9 % under 161.62), low 155.79 (−18.9 % from 192.10), close 167.98; body 11.09 = 2.2 × the red one's 5.03; 12.57 M shares = 0.99 × the 20-session average (12.70 M)
  conf: "2022-02-28",       // close 171.99: +2.4 % on the question day, after 170.93 on 25 Feb
  under: "2022-03-07",      // close 150.10, under the engulfing's low (155.79)
  bottom: "2022-03-14",     // close 141.29: −15.9 % from 167.98
  line: 155.79,             // the engulfing candle's low
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
