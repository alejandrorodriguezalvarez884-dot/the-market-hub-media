// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): AMD, daily, 2024.
window.EPISODE = {
  from: "2024-02-01",       // the first candle on the chart
  to: "2024-08-09",         // the last, once all is told
  peak: "2024-03-08",       // high 227.30; close of 03-07 211.38 (+125.7 % from 93.67 on 2023-10-26)
  peakPrice: 227.30,
  hi1: "2024-04-01",        // the upper line: high 187.24 ...
  hi1Price: 187.24,
  lo1: "2024-05-02",        // the lower line: low 141.16 ... (close of 05-01 144.27, −31.7 % from 03-07)
  lo1Price: 141.16,
  hi2: "2024-05-28",        // ... and high 174.55
  hi2Price: 174.55,
  lo2: "2024-07-01",        // ... and low 153.64
  lo2Price: 153.64,
  ask: "2024-07-03",        // the last candle before the question: close 163.90 (1.6 % under the upper line, 166.62)
  askClose: 163.90,
  askUp: 166.62, askLo: 154.26,
  brk: "2024-07-05",        // close 171.90, 3.4 % over the upper line (166.30), 1.24 times the 50-session volume
  brkClose: 171.90,
  top: "2024-07-10",        // close 183.96, +12.2 % from the ask
  topClose: 183.96,
  drop: "2024-07-17",       // close 159.43, −10.2 % in a day, back inside and under the ask
  dropClose: 159.43,
  out: "2024-07-18",        // close 155.77, under the lower line (157.38)
  low: "2024-08-07",        // close 128.67, −21.5 % from the ask (low 121.83 on 08-05)
  lowClose: 128.67,
  end: "2024-07-19",        // the lines drawn up to here: upper 163.13, lower 157.70 (they meet on 07-31)
  endUp: 163.13, endLo: 157.70,
};
// The chart's options shared by every scene: the same axis, the same prices hidden until "AMD".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
// The two lines of the triangle, through the real highs and lows (extended to 07-19).
window.upLine = (extra) => Object.assign({ type: "path", color: "amber", width: 6,
  points: [[EPISODE.hi1, EPISODE.hi1Price], [EPISODE.hi2, EPISODE.hi2Price], [EPISODE.end, EPISODE.endUp]] }, extra);
window.loLine = (extra) => Object.assign({ type: "path", color: "sky", width: 6,
  points: [[EPISODE.lo1, EPISODE.lo1Price], [EPISODE.lo2, EPISODE.lo2Price], [EPISODE.end, EPISODE.endLo]] }, extra);
