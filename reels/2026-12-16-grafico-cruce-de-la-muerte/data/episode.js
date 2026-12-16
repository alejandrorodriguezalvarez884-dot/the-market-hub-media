// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): GOOGL, daily, December 2024 to July 2025.
window.EPISODE = {
  from: "2024-12-02",       // the first candle on the chart
  to: "2025-07-25",         // the last, once all is told
  peak: "2025-02-04",       // the highest close before the fall: 206.38
  peakClose: 206.38,
  ask: "2025-04-08",        // the death cross: the 50-session mean 173.44 under the 200-session one 174.06 (the day before, 174.39 over 174.21); close 144.70, −29.9 % from the peak, 16.9 % under the 200-session mean
  askClose: 144.70,
  next: "2025-04-09",       // close 158.71, +9.7 % in a day, 2.0 times the 50-session mean volume
  above: "2025-05-27",      // the first close over the 200-session mean after the cross: 172.90 (mean 171.05)
  forty: "2025-06-05",      // 40 sessions after the cross: close 168.21, +16.2 %
  fortyClose: 168.21,
  drop: "2025-05-07",       // close 151.38, −7.3 % in a day
  golden: "2025-07-24",     // the means cross back: 50-session 174.64 over 200-session 174.14; close 192.17, +32.8 % from the cross
  goldenClose: 192.17,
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
// The chart's options shared by every scene: the same axis, the same prices hidden until "Alphabet".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
