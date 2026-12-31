// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): INTC, daily, adjusted for splits (none in the window).
window.EPISODE = {
  from: "2024-03-01",       // the first candle on the chart
  to: "2024-08-29",         // the last, once all is told
  top: "2024-04-01",        // close 44.52, where the fall starts
  t1: "2024-05-08",         // first touch: low 29.73 (−33.2 % on 44.52) = the support line
  t2: "2024-05-23",         // low 29.87
  t3: "2024-05-31",         // low 29.94
  t4: "2024-06-04",         // low 29.94
  bounce: "2024-07-17",     // high 37.16 (+25.0 % on 29.73), close 34.46
  ask: "2024-08-01",        // the question: close 29.05, 2.3 % under 29.73; 107.7 M shares = 2.28 × the 50-session average (47.1 M)
  next: "2024-08-02",       // close 21.48: −26.1 % in a day (results the evening before, 1 Aug 2024 at 16:01 New York)
  end: "2024-08-29",        // close 20.13: −30.7 % on 29.05, 20 sessions later; first close back over 29.73: 2025-09-18 (30.57)
  line: 29.73,              // the support: the first touch's low
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
