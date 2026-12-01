// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): TXN, daily, 2025.
window.EPISODE = {
  from: "2025-02-03",       // the first candle on the chart
  to: "2025-07-25",         // the last, once all is told
  top: "2025-02-21",        // high 205.75: where the fall before the pattern starts
  ls: "2025-03-13",         // left shoulder: low 172.09
  n1: "2025-03-24",         // first reaction high: 187.48
  hd: "2025-04-11",         // head: low 139.95 (−32.0 % from 205.75; 18.7 % under the left shoulder, 19.5 % under the right)
  mid: "2025-04-24",        // the climb out of the head
  n2: "2025-05-21",         // second reaction high: 189.90 (the neckline)
  rs: "2025-05-23",         // right shoulder: low 173.75 (0.96 % above the left)
  ask: "2025-06-03",        // the last candle before the question: close 188.08 (1.0 % under 189.90)
  brk: "2025-06-04",        // close 190.72, over the neckline; 5.78 M shares = 0.79 × the 20-session average (7.35 M)
  peak: "2025-07-11",       // close 221.25: +17.6 % from 188.08, the highest close from 4 Jun to 22 Jul
  pre: "2025-07-22",        // close 214.92
  drop: "2025-07-23",       // close 186.25: −13.3 % in a day, back under the neckline
  line: 189.90,             // the neckline: the high of 21 May (the one of 24 Mar, 187.48)
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
