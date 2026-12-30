// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): AVGO, daily, adjusted for the 10-for-1 split of July 2024.
window.EPISODE = {
  from: "2023-12-15",       // the first candle on the chart
  to: "2024-03-08",         // the last, once all is told
  low1: "2024-01-04",       // close 104.90, where the rise starts
  green: "2024-02-05",      // the green candle: open 122.70, close 124.31 (+18.5 % on 104.90)
  ask: "2024-02-06",        // the engulfing candle and the question: open 126.36 (1.6 % over 124.31), high 127.21, low 121.19, close 122.27; body 4.09 = 2.5 × the green one's 1.61; 25.35 M shares = 0.94 × the 20-session average (26.96 M)
  over: "2024-02-08",       // close 127.48, over the engulfing's high (127.21)
  top: "2024-03-07",        // close 140.70: +15.1 % from 122.27
  drop: "2024-03-08",       // close 130.87: −7.0 % in a day
  line: 127.21,             // the engulfing candle's high
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
