// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): DIS, daily, May 2023 to March 2024.
window.EPISODE = {
  from: "2023-05-01",       // the first candle on the chart
  to: "2024-03-28",         // the last, once all is told (high 123.74)
  peak: "2023-05-08",       // the highest close on the chart before the fall: 102.97
  peakClose: 102.97,
  trough: "2023-10-04",     // the lowest close: 79.32, −23.0 % from the peak (low 78.73)
  troughClose: 79.32,
  ask: "2024-01-04",        // the golden cross: the 50-session mean 89.88 over the 200-session one 89.74 (the day before, 89.73 under 89.76); close 90.56, +14.2 % from the trough, 0.9 % over the 200-session mean
  askClose: 90.56,
  askMean: 89.81,           // where the two means meet, for the ring
  dip: "2024-01-10",        // close 89.29, under the 200-session mean (89.64): −1.4 % from the ask
  dipClose: 89.29,
  jump: "2024-02-08",       // close 110.54, +11.5 % in a day, 5.0 times the 50-session mean volume
  jumpClose: 110.54,
  forty: "2024-03-04",      // 40 sessions after the cross: close 113.69, +25.5 %
  fortyClose: 113.69,
  top: "2024-04-02",        // the highest close after: 122.82, +35.6 % (high 123.74 on 03-28)
  topClose: 122.82,
  // Outside the chart, in data/candles.js too: a golden cross on 2023-03-10 (101.63 over 101.59,
  // close 93.57) undone on 2023-04-12, 22 sessions later (100.97 under 101.03, close 97.94); and
  // the death cross of 2024-07-25 (99.84 under 100.15), close 89.21, under the ask's 90.56.
};
// A simple moving average of `n` closes, as [day, value] points from the chart's first day to `to`
// (ChartSchool: "Moving Averages - Simple and Exponential"). Read from the candles, before the
// chart starts too: the 200-session mean needs 200 closes behind it.
window.maPoints = (n, to, start = EPISODE.from) => {
  const rows = CANDLES.rows, out = [];
  for (let i = n - 1; i < rows.length; i++) {
    const day = rows[i][0];
    if (day < start) continue;
    if (day > to) break;
    let s = 0;
    for (let k = i - n + 1; k <= i; k++) s += rows[k][4];
    out.push([day, s / n]);
  }
  return out;
};
window.maLine = (n, to, extra, start) => Object.assign({ type: "path", color: n === 50 ? "sky" : "amber", width: 6, points: maPoints(n, to, start) }, extra);
// Both means, already drawn, from the first day to `to`.
window.bothMeans = (to) => [maLine(200, to, { at: 0, for: 0.01 }), maLine(50, to, { at: 0, for: 0.01 })];
// The chart's options shared by every scene: the same axis, the same prices hidden until "Disney".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
