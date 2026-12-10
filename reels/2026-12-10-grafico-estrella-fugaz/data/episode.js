// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): Broadcom (AVGO), daily, 2025.
window.EPISODE = {
  from: "2025-02-03",       // the first candle on the chart
  to: "2025-06-26",         // the last, once all is told
  feb: "2025-02-05",        // high 237.93, the highest before the fall
  low: "2025-04-07",        // low 138.10: -42.0 % from 237.93
  pre: "2025-05-20",        // the day before the star: close 231.68
  ask: "2025-05-21",        // the shooting star: open 228.39, high 236.50, low 227.83, close 229.73; upper wick 6.77 = 5.1 times the body (1.34); +66.4 % over the low of 2025-04-07; the question
  dip: "2025-05-23",        // close 228.72, the lowest close after the star (-0.4 %)
  above: "2025-05-28",      // close 239.43, the first close above the star's high, 4 sessions later
  drop: "2025-06-06",       // close 246.93, -5.0 % from 259.93
  top: "2025-06-26",        // close 270.17: +17.6 % over 229.73, 24 sessions later
  res: 237.93,              // February's high
  starHigh: 236.50,
  starClose: 229.73,
  floor: 138.10,
};
// The chart's options shared by every scene: the same axis, volume always on (so the candles never move), prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to, volume: true }, extra);
