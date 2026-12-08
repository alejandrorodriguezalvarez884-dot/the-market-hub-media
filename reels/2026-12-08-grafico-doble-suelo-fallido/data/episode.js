// The episode this reel shows, the same in every scene (skill chart-reel): the days on the chart,
// where it stops for the question, and the prices the marks point at. Every price is a candle's,
// from data/candles.js (Yahoo Finance): AMD, daily, 2021-2022.
window.EPISODE = {
  from: "2021-11-01",       // the first candle on the chart
  to: "2022-05-13",         // the last, once all is told
  top0: "2021-11-30",       // high 164.46: where the fall before starts
  low1: "2022-01-28",       // low 99.35 (−39.6 % from 164.46): the first bottom
  peak: "2022-02-09",       // high 132.96 (+33.8 % over 99.35): the peak between the bottoms
  low2: "2022-03-08",       // low 100.08 (+0.7 % over 99.35, 26 sessions later): the second bottom
  ask: "2022-03-29",        // close 123.23 (+23.1 % over 100.08, −7.3 % under 132.96), the highest close after: the question
  drop: "2022-03-31",       // close 109.34, −8.3 % on 119.22
  brk: "2022-04-11",        // close 97.37: the first close under both bottoms
  bottom: "2022-04-27",     // close 84.91: −31.1 % from 123.23 (^NDX −14.7 % the same days)
  line: 132.96,             // the peak: a close over it would have confirmed the pattern; none came
  floor: 99.35,             // the lower of the two bottoms
};
// The chart's options shared by every scene: the same axis, the same prices hidden until the name.
window.chartOf = (extra) => Object.assign({ from: EPISODE.from, to: EPISODE.to }, extra);
