// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): JPM, daily, May to November 2022.
window.EPISODE = {
  from: "2022-05-02",       // the first candle on the chart
  to: "2022-11-30",         // the last, once all is told (close 138.18)
  peak: "2022-05-31",       // the highest close on the chart before the fall: 132.23
  peakClose: 132.23,
  floor: 104.40,            // the support: lows of 104.40 (09-29), 104.40 (09-30), 104.46 (10-03), 104.52 (10-10)
  touches: ["2022-09-29", "2022-09-30", "2022-10-03", "2022-10-10"],
  floorFrom: "2022-09-26",  // the zone round it starts: low 106.06 (as on 07-14)
  lowClose: "2022-09-30",   // the lowest close before the break: 104.50, −21.0 % from the peak
  ask: "2022-10-11",        // the break: close 101.96, 2.3 % under the floor (1.1 times the 50-session mean volume)
  askClose: 101.96,
  under: "2022-10-12",      // still under: close 103.61 (low 101.28, the lowest on the chart)
  underClose: 103.61,
  back: "2022-10-13",       // back over: close 109.37, +5.6 % in a day, 1.9 times the 50-session mean volume
  backClose: 109.37,
  thirty: "2022-11-22",     // 30 sessions after the ask: close 135.04, +32.4 %
  thirtyClose: 135.04,
  // Against it, on the same chart: May's floor (lows of 115.37 on 05-12 and 115.02 on 05-20) was
  // lost on 06-14 (close 114.06), and on 07-14 the close was 108.00, 6.1 % under it.
  mayFloor: 115.02,
  mayLost: "2022-06-14",
  july: "2022-07-14",
  julyClose: 108.00,
};
// The chart's options shared by every scene: the same axis, the same prices hidden until "JPMorgan".
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
// The support line, already drawn, from where the price first leans on it to `to`.
window.floorLine = (extra = {}) => Object.assign({ type: "level", price: EPISODE.floor, from: "2022-07-01", color: "amber", label: "Suelo" }, extra.say ? {} : { at: 0, for: 0.01 }, extra);
