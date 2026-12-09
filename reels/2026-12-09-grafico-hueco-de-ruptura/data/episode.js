// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): ASML, daily, 2023-2024.
window.EPISODE = {
  from: "2023-11-13",       // the first candle on the chart
  to: "2024-03-08",         // the last, once all is told
  box0: "2023-12-14",       // the congestion area starts: lows 696.08 (2024-01-17), highs 778.67 (2024-01-23), 26 sessions
  boxLow: "2024-01-17",     // low 696.08, the floor of the area
  pre: "2024-01-23",        // the day before the gap: high 778.67, close 778.39, the top of the area
  ask: "2024-01-24",        // the gap: open 826.86, low 826.50 (+6.1 % over 778.67), close 847.31 (+8.9 %), 7.75 M shares (8.8 times the 50-day mean): the question
  top: "2024-03-07",        // close 1047.39: +23.6 % over 847.31, 30 sessions later; lowest low in between 853.21 (2024-01-26)
  edge: 778.67,             // the gap's edge: the high of the day before; a low at or under it fills the gap (first on 2024-08-05, low 767.41)
  gapLow: 826.50,           // the gap day's low: the gap runs from 778.67 to 826.50
  floor: 696.08,            // the area's floor
};
// The chart's options shared by every scene: the same axis, volume always on (so the candles never move), prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to, volume: true }, extra);
