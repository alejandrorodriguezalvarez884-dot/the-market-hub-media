// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): NVDA, daily, 2023, adjusted for splits (10 for 1, June 2024).
window.EPISODE = {
  from: "2023-04-17",       // the first candle on the chart
  to: "2023-07-19",         // the last, once all is told
  base: "2023-05-24",       // the close before the jump: 30.54 (results, after the bell)
  baseClose: 30.538,
  gap: "2023-05-25",        // opens 38.52, closes 37.98 (+24.4 %); 1,544 M shares, 3.6 times the 50-session mean (432 M)
  top: "2023-05-30",        // the flagpole's top: high 41.94 (+37.3 % from 30.54)
  topPrice: 41.938,
  flag0: "2023-05-31",      // the flag: 05-31 to 06-12, nine sessions, 517 M shares a day (half the 1,061 M of 05-25 to 05-30)
  flagLow: "2023-06-07",    // its lowest: 37.36 (10.9 % under the top)
  ask: "2023-06-12",        // the last candle before the question: close 39.48, upper line 39.55
  askClose: 39.479,
  out: "2023-06-13",        // the first close above the flag's upper line: 41.02 (the line: 39.40)
  high: "2023-06-14",       // the first close above the top: 43.00
  end: "2023-07-18",        // close 47.49: +20.3 % from 06-12's close, the highest close to 07-31
  endClose: 47.494,
  dip: "2023-06-26",        // close 40.63, −3.7 % in a day, back under the top
};
// The flag's two parallel lines (StockCharts: "the price action needs to be contained within two
// parallel trend lines"): the upper through the highs of 06-02 (40.50) and 06-09 (39.71), the
// lower parallel to it through the low of 05-31 (37.82). Counted in sessions; every candle from
// 05-31 to 06-12 is inside them.
window.flagAt = (day, which) => {
  const days = CANDLES.rows.map((r) => r[0]);
  const k = days.indexOf(day) - days.indexOf("2023-06-02");
  const slope = (39.71 - 40.50) / 5;
  return (which === "low" ? 37.82 - 2 * slope : 40.50) + slope * k;
};
window.flagLine = (which, to, extra) => Object.assign({ type: "path", color: which === "low" ? "sky" : "amber", width: 6,
  points: [["2023-05-31", flagAt("2023-05-31", which)], [to, flagAt(to, which)]] }, extra);
// The chart's options shared by every scene: the same axis, the same prices hidden until "Nvidia".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
