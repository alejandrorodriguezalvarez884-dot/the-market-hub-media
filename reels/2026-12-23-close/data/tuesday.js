// Tuesday 22 December's closes, missing from Yahoo Finance's daily history when `make reeldata`
// read it at 22:06 of Spain on the 23rd (it jumps from Monday 21 to Wednesday 23). Without them the
// charts would measure today against Monday. Each close comes from a source of the script: the
// series of reels/2026-12-22-close/data/series.js (Yahoo Finance, read at 22:06 of Spain on the
// 22nd) and, for Anthropic, The Motley Fool (137,85 dólares). Loaded after series.js.
(() => {
  const closes = { "^GSPC": 7318.07, "^NDX": 27528.26, "^DJI": 49781.23, "^SOX": 9662.63,
                   NVDA: 134.93, MP: 40.85, ANT: 137.85 };
  for (const [symbol, close] of Object.entries(closes)) {
    const s = window.SERIES[symbol];
    if (!s || s.daily.some((r) => r[0] === "2026-12-22")) continue;
    const at = s.daily.findIndex((r) => r[0] > "2026-12-22");
    s.daily.splice(at < 0 ? s.daily.length : at, 0, ["2026-12-22", close]);
  }
})();
