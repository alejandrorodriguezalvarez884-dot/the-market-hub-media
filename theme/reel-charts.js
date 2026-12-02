// The charts of the daily reels: the day told with real data, drawn as the voice tells it (the
// owner, 2026-12-02: "que cuenten una historia y que mejoren mucho las gráficas"). A slide loads,
// in this order:
//
//   <script src="../data/series.js"></script>         the series, read by `make reeldata` (Yahoo Finance)
//   <script src="../../../theme/reel.js"></script>
//   <script src="../../../theme/reel-charts.js"></script>
//   <script> reelLine("canvas.chart", { ... }); </script>
//
// Everything is drawn again at the time of every frame, like the rest of a reel (theme/reel.js), so
// the same slide always gives the same film. A cue is a word of the scene's narration (say:
// "petróleo"; the rules of data-say) or seconds (at: 1.5). Every point drawn is real: it comes from
// data/series.js, or from the rows the slide writes, which come from a source of the script.
//
// reelLine(canvas, options)       a line that draws itself, with its figure riding on its head
//   series   [{ symbol: "^NDX", label: "Nasdaq 100", color: "amber" }]   one, or up to four to compare
//   span     "day"    one session in 5-minute bars (day: "2026-12-01"; the last one if not said);
//                     whole: true leaves room for the hours still to come (an open's reel)
//            "days"   the last sessions in 5-minute bars, side by side (days: 5)
//            "daily"  daily closes (from: "2026-09-01", to: ...; or last: 60 sessions)
//   unit     "pct" (against the close before the first point: the default with several series) or "price"
//   draw     [{ to: "17:30", at: 0, for: 2 }, { say: "tarde", for: 3 }]   how far the line has got, step
//            by step; `to` is a place (below) and the end if not said. Not said at all: drawn over the
//            first 2.5 seconds.
//   base     "Cierre del lunes"   the name of the dashed line the move is measured against
//   marks    each with say or at (when it comes in), and `when` (where: "17:30" in Spain's time,
//            "2026-12-01 17:30" with several days, or a day "2026-11-20" on daily closes):
//            { type: "event", when, label }       a flag on the line at that moment
//            { type: "peak", which: "high"|"low", label }   a ring on the highest or lowest point drawn
//            { type: "level", value, label }      a horizontal line at a value of the y axis
//            { type: "zone", from, to, label }    a band between two moments
//   focus    { from: "2026-11-20", say: "noviembre", for: 1.2 }   then the chart closes in on that
//            part: from the year to the last days, in one move
//
// reelBars(element, options)      rows sorted by their figure, bars out from a zero line
//   rows     [["AMD", 8.4, "amd", "ocho"], ["Energía", -0.8]]   name, figure and, if any, a logo of theme/logos
//            and the word of the narration the row waits for (without one, the rows come in turn)
//   say/at, step (seconds between rows), hl: ["Tecnología"] (the ones the voice names), decimals, unit
//
// reelTiles(element, options)     a map: one tile a row, tinted by how much it moved
//   rows     as above; cols: 3; say/at, step
//
// reelStreak(element, options)    the last sessions as bars up and down from zero, the run marked
//   symbol, days: 10, run: 3 (the last ones, marked, with their figures), label: "3 seguidos", say/at for
//   the bars and run_say for the run; day: the last session shown; under each bar, its day of the month
(() => {
  const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
  const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
  const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
  const cue = (thing, fallback = 0) => {
    if (!thing) return fallback;
    if (thing.say !== undefined) return window.slideWhen ? window.slideWhen(thing.say) : 0;
    return typeof thing.at === "number" ? thing.at : fallback;
  };
  const css = (name, fallback) => getComputedStyle(document.body).getPropertyValue(name).trim() || fallback;
  const el = (target) => (typeof target === "string" ? document.querySelector(target) : target);
  const number = (v, decimals) => v.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" });
  const signed = (v, decimals = 2, unit = " %") => `${v > 0 ? "▲" : v < 0 ? "▼" : "="} ${number(Math.abs(v), decimals)}${unit}`;
  const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const WEEKDAYS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const clock = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", hour12: false });
  const madrid = (stamp) => clock.format(new Date(stamp * 1000)).slice(0, 5);
  const dayOf = (stamp, offset) => new Date((stamp + offset) * 1000).toISOString().slice(0, 10);
  const lines = [];

  // --- The points of a series, for a span ---------------------------------------------------------
  // Each point: { v: its price, day, time (Spain, intraday only) }. `before` is the close the move
  // is measured against: the one before the first point.
  const pointsOf = (given, o) => {
    const daily = given.daily;
    if (o.span === "daily") {
      let rows = daily.filter((r) => (!o.from || r[0] >= o.from) && (!o.to || r[0] <= o.to));
      if (o.last) rows = rows.slice(-o.last);
      const first = daily.findIndex((r) => r[0] === rows[0][0]);
      return { points: rows.map((r) => ({ v: r[1], day: r[0] })), before: first > 0 ? daily[first - 1][1] : rows[0][1] };
    }
    const bars = given.intraday.map(([stamp, v]) => ({ v, day: dayOf(stamp, given.offset), time: madrid(stamp) }));
    const sessions = [...new Set(bars.map((b) => b.day))].filter((d) => !o.day || d <= o.day);
    const wanted = o.span === "days" ? sessions.slice(-(o.days || 5)) : sessions.slice(-1);
    const points = bars.filter((b) => wanted.includes(b.day));
    // The last bar of a session is a few minutes short of its close: the line ends on the close itself.
    const closed = daily.find((r) => r[0] === points[points.length - 1].day);
    if (closed) points[points.length - 1].v = closed[1];
    const earlier = daily.filter((r) => r[0] < wanted[0]);
    return { points, before: earlier.length ? earlier[earlier.length - 1][1] : points[0].v };
  };

  // Where a moment falls, as a place along the points: "17:30", "2026-12-01 17:30" or "2026-11-20".
  const place = (chart, when) => {
    const points = chart.series[0].points;
    if (when === undefined || when === null) return points.length - 1;
    if (typeof when === "number") return clamp(when, 0, points.length - 1);
    const [a, b] = String(when).trim().split(/\s+/);
    const day = a.includes("-") ? a : null, time = a.includes(":") ? a : b;
    const n = points.findIndex((p) => (!day || p.day >= day) && (!time || (day && p.day > day) || p.time >= time));
    return n < 0 ? points.length - 1 : n;
  };

  window.reelLine = (target, options) => {
    const canvas = el(target);
    const all = window.SERIES || {};
    if (!canvas) throw new Error("reelLine: no canvas");
    const o = { span: "day", ...options };
    const series = (o.series || []).map((s) => {
      const given = all[s.symbol];
      if (!given) throw new Error(`reelLine: no series for ${s.symbol} in data/series.js (make reeldata)`);
      return { ...s, given, ...pointsOf(given, o) };
    });
    if (!series.length || !series[0].points.length) throw new Error("reelLine: nothing to draw");
    o.unit = o.unit || (series.length > 1 ? "pct" : "price");
    for (const s of series) s.values = s.points.map((p) => (o.unit === "pct" ? (p.v / s.before - 1) * 100 : p.v));
    const box = canvas.getBoundingClientRect();
    canvas.width = Math.round(box.width);
    canvas.height = Math.round(box.height);
    const chart = { canvas, o, series };
    // The room on the x axis: the points there are, or a whole session of 5-minute bars (78).
    chart.room = Math.max(series[0].points.length - 1, o.span === "day" && o.whole ? 78 : 1);
    lines.push(chart);
    setupLine(chart);
    drawLine(chart, 0);
    return chart;
  };

  const setupLine = (chart) => {
    const o = chart.o;
    let last = 0;
    chart.steps = (o.draw || [{ at: 0, for: 2.5 }]).map((s) => {
      const step = { from: last, to: place(chart, s.to), at: cue(s), takes: s.for ?? 2 };
      last = step.to;
      return step;
    });
    chart.marks = (o.marks || []).map((m) => ({ ...m, t: cue(m),
      x: m.when !== undefined ? place(chart, m.when) : null,
      x0: m.from !== undefined ? place(chart, m.from) : null, x1: m.to !== undefined ? place(chart, m.to) : null }));
    chart.focus = o.focus ? { t: cue(o.focus), takes: o.focus.for ?? 1.2, from: place(chart, o.focus.from),
      to: o.focus.to !== undefined ? place(chart, o.focus.to) : chart.room } : null;
    const ends = [...chart.steps.map((s) => s.at + s.takes), ...chart.marks.map((m) => m.t + 0.6),
      chart.focus ? chart.focus.t + chart.focus.takes : 0];
    window.slideSeconds = Math.max(Number(window.slideSeconds) || 0, ...ends);
  };

  const reached = (chart, t) => {
    let at = 0;
    for (const s of chart.steps) if (t >= s.at) at = s.from + (s.to - s.from) * smooth((t - s.at) / Math.max(0.01, s.takes));
    return at;
  };
  const valueAt = (s, at) => {
    const n = Math.floor(at), next = Math.min(s.values.length - 1, n + 1);
    return s.values[Math.min(n, s.values.length - 1)] * (1 - (at - n)) + s.values[next] * (at - n);
  };
  const ticksOf = (low, high, count) => {
    const raw = (high - low) / count, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw) || raw;
    const out = [];
    for (let v = Math.ceil(low / step) * step; v <= high + step * 1e-6; v += step) out.push(Number(v.toFixed(8)));
    return out;
  };

  const drawLine = (chart, t) => {
    const { canvas, o, series } = chart;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const COLORS = { up: css("--up", "#35c98f"), down: css("--down", "#ff6b57"), amber: css("--amber", "#f2c14e"),
      sky: css("--sky", "#63b3ff"), ink: css("--ink-strong", "#f6f4ee"), violet: "#b79cff" };
    const INK = css("--ink-strong", "#f6f4ee"), MUTED = css("--muted", "#9a988f");
    const SANS = css("--sans", "sans-serif"), MONO = css("--mono", "monospace");
    const light = document.body.classList.contains("light");
    const rule = light ? "rgba(21,18,13,0.1)" : "rgba(255,255,255,0.09)";
    const pad = { left: 8, right: series.length > 1 ? 262 : 214, top: 84, bottom: 62 };
    const many = series.length > 1;
    ctx.clearRect(0, 0, W, H);

    // The window on x: the whole of it, or closing in on a part (focus).
    const f = chart.focus ? smooth((t - chart.focus.t) / chart.focus.takes) : 0;
    const x0 = chart.focus ? chart.focus.from * f : 0;
    const x1 = chart.focus ? chart.room + (chart.focus.to - chart.room) * f : chart.room;
    const X = (n) => pad.left + ((n - x0) / Math.max(1e-6, x1 - x0)) * (W - pad.left - pad.right);

    // The room on y: what the window holds, and the line the move is measured against.
    const base = o.unit === "pct" ? 0 : series[0].before;
    const lowN = Math.max(0, Math.floor(x0)), highN = Math.ceil(x1);
    let low = Infinity, high = -Infinity;
    const span = (from, to) => {
      let a = Infinity, b = -Infinity;
      for (const s of series) for (let n = from; n <= Math.min(to, s.values.length - 1); n++) { a = Math.min(a, s.values[n]); b = Math.max(b, s.values[n]); }
      return [a, b];
    };
    if (chart.focus && f > 0 && f < 1) {   // between the two windows, the room moves with the window
      const [a0, b0] = span(0, chart.room), [a1, b1] = span(chart.focus.from, chart.focus.to);
      low = a0 + (a1 - a0) * f; high = b0 + (b1 - b0) * f;
    } else [low, high] = span(lowN, highN);
    const showBase = o.base !== false && (o.span !== "daily" || o.unit === "pct");
    if (showBase) { low = Math.min(low, base); high = Math.max(high, base); }
    for (const m of chart.marks) if (m.type === "level") { low = Math.min(low, m.value); high = Math.max(high, m.value); }
    const room = (high - low) || Math.abs(high) * 0.01 || 1;
    low -= room * 0.1; high += room * 0.14;
    const Y = (v) => pad.top + (1 - (v - low) / (high - low)) * (H - pad.top - pad.bottom);
    const say = (v) => (o.unit === "pct" ? `${v > 0 ? "+" : v < 0 ? "−" : ""}${number(Math.abs(v), Math.abs(high - low) < 4 ? 1 : 0)} %`
      : number(v, v < 100 ? 2 : 0));

    // The rules and their figures, on the right.
    ctx.font = `600 26px ${MONO}`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    for (const v of ticksOf(low + room * 0.06, high - room * 0.06, 3)) {
      ctx.strokeStyle = rule; ctx.lineWidth = 2; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(pad.left, Y(v)); ctx.lineTo(W - pad.right, Y(v)); ctx.stroke();
    }
    const figures = (taken) => {   // the figures of the rules, where no head's figure sits
      if (many) return;
      ctx.font = `600 26px ${MONO}`; ctx.textBaseline = "middle"; ctx.textAlign = "right"; ctx.fillStyle = MUTED; ctx.globalAlpha = 0.75;
      for (const v of ticksOf(low + room * 0.06, high - room * 0.06, 3)) if (!taken.some((y) => Math.abs(y - Y(v)) < 52)) ctx.fillText(say(v), W - 6, Y(v));
      ctx.globalAlpha = 1;
    };

    // What is on the x axis: hours of Spain, days of the week, or months.
    const points = series[0].points;
    ctx.fillStyle = MUTED; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    let lastX = -999;
    const label = (n, text, tick = true) => {
      const x = X(n);
      if (x < pad.left + 30 || x > W - pad.right - 10 || x - lastX < 120) return;
      lastX = x;
      ctx.fillText(text, x, H - 14);
      if (tick) { ctx.strokeStyle = rule; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, pad.top - 20); ctx.lineTo(x, H - pad.bottom + 8); ctx.stroke(); }
    };
    if (o.span === "day") {
      const [hh, mm] = points[0].time.split(":").map(Number);
      for (let n = 0; n <= chart.room; n++) {
        const minutes = hh * 60 + mm + n * 5;
        if (n === 0 || minutes % 120 === 0) label(n, `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`, n > 0);
      }
    } else if (o.span === "days") {
      points.forEach((p, n) => { if (!n || p.day !== points[n - 1].day) label(n + 6, WEEKDAYS[new Date(p.day + "T12:00:00Z").getUTCDay()] + " " + Number(p.day.slice(8)), false); });
      ctx.setLineDash([4, 10]);
      points.forEach((p, n) => { if (n && p.day !== points[n - 1].day) { ctx.strokeStyle = rule; ctx.beginPath(); ctx.moveTo(X(n - 0.5), pad.top - 20); ctx.lineTo(X(n - 0.5), H - pad.bottom + 8); ctx.stroke(); } });
      ctx.setLineDash([]);
    } else {
      const spanDays = x1 - x0;
      points.forEach((p, n) => {
        if (!n) return;
        if (spanDays > 45 ? p.day.slice(0, 7) !== points[n - 1].day.slice(0, 7) : n % Math.max(1, Math.round(spanDays / 5)) === 0) {
          label(n, spanDays > 45 ? MONTHS[Number(p.day.slice(5, 7)) - 1] : `${Number(p.day.slice(8))} ${MONTHS[Number(p.day.slice(5, 7)) - 1]}`, false);
        }
      });
    }

    // The line the move is measured against.
    if (showBase && Y(base) > pad.top - 10 && Y(base) < H - pad.bottom + 10) {
      ctx.strokeStyle = light ? "rgba(21,18,13,0.45)" : "rgba(255,255,255,0.5)"; ctx.lineWidth = 3; ctx.setLineDash([10, 12]);
      ctx.beginPath(); ctx.moveTo(pad.left, Y(base)); ctx.lineTo(W - pad.right, Y(base)); ctx.stroke(); ctx.setLineDash([]);
      if (typeof o.base === "string") {
        const over = series[0].values[series[0].values.length - 1] < base;   // on the side the line leaves free
        ctx.font = `600 24px ${MONO}`; ctx.fillStyle = MUTED; ctx.textAlign = "right"; ctx.textBaseline = over ? "bottom" : "top";
        ctx.fillText(o.base.toUpperCase(), W - pad.right, Y(base) + (over ? -8 : 12));
      }
    }

    // Bands, behind the lines.
    for (const m of chart.marks) {
      if (m.type !== "zone" || t < m.t) continue;
      const a = ease((t - m.t) / 0.5), color = COLORS[m.color || "amber"];
      ctx.globalAlpha = 0.16 * a; ctx.fillStyle = color;
      ctx.fillRect(X(m.x0), pad.top - 20, X(m.x1) - X(m.x0), H - pad.bottom - pad.top + 28);
      ctx.globalAlpha = a;
      if (m.label) { ctx.font = `700 26px ${SANS}`; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText(m.label, (X(m.x0) + X(m.x1)) / 2, pad.top - 14); }
      ctx.globalAlpha = 1;
    }

    // The lines, as far as they have got.
    const at = reached(chart, t);
    ctx.save();
    ctx.beginPath(); ctx.rect(pad.left - 4, 0, W - pad.left - pad.right + 8, H); ctx.clip();
    const trace = (s) => {
      ctx.beginPath();
      const first = Math.max(0, Math.floor(x0) - 1);
      for (let n = first; n <= Math.floor(at); n++) { n === first ? ctx.moveTo(X(n), Y(s.values[n])) : ctx.lineTo(X(n), Y(s.values[n])); }
      ctx.lineTo(X(at), Y(valueAt(s, at)));
    };
    for (const s of series) {
      const now = valueAt(s, at);
      const color = COLORS[s.color] || (many ? COLORS.amber : null);
      if (!many && showBase) {
        // One line: green over the dashed line and red under it, with its area; the sign is the story.
        for (const [side, tint] of [["over", COLORS.up], ["under", COLORS.down]]) {
          ctx.save();
          ctx.beginPath();
          side === "over" ? ctx.rect(0, 0, W, Y(base)) : ctx.rect(0, Y(base), W, H - Y(base));
          ctx.clip();
          trace(s);
          ctx.lineTo(X(at), Y(base)); ctx.lineTo(X(Math.max(0, Math.floor(x0) - 1)), Y(base)); ctx.closePath();
          const g = ctx.createLinearGradient(0, side === "over" ? pad.top : H - pad.bottom, 0, Y(base));
          g.addColorStop(0, tint + "55"); g.addColorStop(1, tint + "08");
          ctx.fillStyle = color ? color + "22" : g; ctx.fill();
          trace(s);
          ctx.strokeStyle = color || tint; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
          ctx.restore();
        }
      } else {
        const tint = color || (now >= s.values[Math.max(0, Math.floor(x0))] ? COLORS.up : COLORS.down);
        if (!many) {
          trace(s);
          ctx.lineTo(X(at), H - pad.bottom + 8); ctx.lineTo(X(Math.max(0, Math.floor(x0) - 1)), H - pad.bottom + 8); ctx.closePath();
          const g = ctx.createLinearGradient(0, pad.top, 0, H - pad.bottom);
          g.addColorStop(0, tint + "44"); g.addColorStop(1, tint + "00");
          ctx.fillStyle = g; ctx.fill();
        }
        trace(s);
        ctx.strokeStyle = tint; ctx.lineWidth = many ? 6 : 7; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
        s.tint = tint;
      }
    }
    ctx.restore();

    // Flags, rings and levels, over the lines.
    const pill = (text, x, y, color, alpha = 1, align = "center", size = 28) => {
      ctx.font = `800 ${size}px ${SANS}`;
      const w = ctx.measureText(text).width + size * 0.9, h = size * 1.7;
      let left = align === "center" ? x - w / 2 : align === "left" ? x : x - w;
      left = clamp(left, 2, W - w - 2);
      ctx.globalAlpha = alpha; ctx.fillStyle = color;
      ctx.beginPath(); ctx.roundRect(left, y - h / 2, w, h, h * 0.32); ctx.fill();
      ctx.fillStyle = "#0b0c0e"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(text, left + size * 0.45, y + 1);
      ctx.globalAlpha = 1;
      return { left, w, h };
    };
    let flags = 0;
    for (const m of chart.marks) {
      if (t < m.t || m.type === "zone") continue;
      const a = ease((t - m.t) / 0.45), color = COLORS[m.color || "amber"], main = series[0];
      if (m.type === "level") {
        ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.globalAlpha = a;
        ctx.beginPath(); ctx.moveTo(pad.left, Y(m.value)); ctx.lineTo(pad.left + (W - pad.left - pad.right) * a, Y(m.value)); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
        if (m.label) pill(m.label, pad.left + 8, Y(m.value) - 34, color, a, "left", 26);
        continue;
      }
      let n = m.x;
      if (m.type === "peak") {
        n = 0;
        for (let k = Math.max(0, Math.floor(x0)); k <= Math.floor(at); k++) if (m.which === "low" ? main.values[k] < main.values[n] : main.values[k] > main.values[n]) n = k;
      }
      if (n === null || n > at + 0.5) continue;   // the line has not got there yet
      const x = X(n), y = Y(main.values[Math.min(n, main.values.length - 1)]);
      if (m.type === "event") {
        const top = pad.top - 44 + (flags++ % 2) * 0;
        ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.setLineDash([6, 8]); ctx.globalAlpha = a;
        ctx.beginPath(); ctx.moveTo(x, top + 20); ctx.lineTo(x, top + 20 + (y - top - 20) * a); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        pill(m.label || "", x, top, color, a);
      }
      const under = m.type === "peak" && m.which === "low";
      ctx.globalAlpha = a; ctx.strokeStyle = color; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y, 14 + (1 - a) * 26, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      if (m.type === "peak" && m.label) pill(m.label, x, y + (under ? 50 : -50), color, a, "center", 26);
    }

    // The head of each line: a dot that breathes, and its figure riding beside it.
    const heads = series.map((s) => ({ s, v: valueAt(s, at), y: Y(valueAt(s, at)) })).sort((a, b) => a.y - b.y);
    for (let n = 1; n < heads.length; n++) heads[n].y = Math.max(heads[n].y, heads[n - 1].y + (many ? 94 : 64));   // no two figures on top of each other
    const x = X(at), taken = [];
    if (at > 0 || t > 0) for (const h of heads) {
      const s = h.s, yDot = Y(h.v);
      const tint = s.tint || (h.v >= base ? COLORS.up : COLORS.down);
      const beat = 0.5 + 0.5 * Math.sin(t * 5);
      ctx.fillStyle = tint; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(x, yDot, 18 + beat * 10, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, yDot, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, yDot, 4, 0, Math.PI * 2); ctx.fill();
      const pct = o.unit === "pct" ? h.v : (h.v / s.before - 1) * 100;
      const priced = !many && o.unit === "price" && o.span === "daily";   // a path of prices says the price; the rest, the move
      const shown = priced ? `${number(h.v, h.v < 100 ? 2 : 0)}${s.given.currency === "USD" ? " $" : ""}` : signed(pct);
      const ink = priced || many ? tint : (pct >= 0 ? COLORS.up : COLORS.down);
      const size = many ? 34 : 40, name = many ? (s.label || s.symbol) : "";
      ctx.font = `800 ${size}px ${SANS}`;
      let w = ctx.measureText(shown).width;
      if (name) { ctx.font = `700 24px ${SANS}`; w = Math.max(w, ctx.measureText(name).width); }
      w += 28;
      const tall = name ? 86 : size * 1.6;
      const bx = Math.min(x + 26, W - w - 2), by = clamp(h.y, pad.top, H - pad.bottom) - tall / 2;
      taken.push(by + tall / 2);
      ctx.fillStyle = light ? "rgba(255,255,255,0.94)" : "rgba(10,11,13,0.92)";
      ctx.beginPath(); ctx.roundRect(bx, by, w, tall, 12); ctx.fill();
      ctx.strokeStyle = tint; ctx.lineWidth = 3; ctx.stroke();
      ctx.textAlign = "left"; ctx.textBaseline = "middle";
      if (name) { ctx.font = `700 24px ${SANS}`; ctx.fillStyle = MUTED; ctx.fillText(name, bx + 14, by + 24); }
      ctx.font = `800 ${size}px ${SANS}`; ctx.fillStyle = ink;
      ctx.fillText(shown, bx + 14, by + (name ? 58 : tall / 2 + 2));
    }
    figures(taken);
  };

  // --- Rows that grow from a zero line ------------------------------------------------------------
  const rowsOf = (o) => (o.rows || []).map(([name, value, logo, say]) => ({ name, value: Number(value), logo, say }));
  const logoOf = (logo, name) => (logo ? `<span class="logo"><img src="../../../theme/logos/${logo}.svg" alt="${name}"></span>` : "");
  const timed = [];   // [element, the cue it waits for, seconds after it]
  const settle = () => { for (const [node, thing, after] of timed) node.style.setProperty("--at", `${cue(thing) + after}s`); };

  window.reelBars = (target, options) => {
    const host = el(target), o = { decimals: 1, unit: " %", step: 0.14, sort: true, ...options };
    const rows = rowsOf(o);
    if (o.sort) rows.sort((a, b) => b.value - a.value);
    const most = Math.max(...rows.map((r) => Math.abs(r.value)), 1e-9);
    const down = Math.max(0, -Math.min(...rows.map((r) => r.value))), up = Math.max(0, ...rows.map((r) => r.value));
    const zero = (down / (down + up || 1)) * 100;
    host.classList.add("rank");
    host.innerHTML = "";
    rows.forEach((r, n) => {
      const row = document.createElement("div");
      row.className = `rank-row in${(o.hl || []).includes(r.name) ? " hl-row" : ""}`;
      const width = (Math.abs(r.value) / (down + up || most)) * 100;
      row.innerHTML = `<span class="rank-name">${logoOf(r.logo, r.name)}${r.name}</span>`
        + `<span class="rank-track"><i class="${r.value >= 0 ? "g" : "r"}" style="left:${r.value >= 0 ? zero : zero - width}%;width:${width}%;transform-origin:${r.value >= 0 ? "left" : "right"}"></i>`
        + `<u style="left:${zero}%"></u></span>`
        + `<span class="rank-fig ${r.value > 0 ? "g" : r.value < 0 ? "r" : ""}">${signed(r.value, o.decimals, o.unit)}</span>`;
      host.appendChild(row);
      const wait = r.say ? { say: r.say } : o, after = r.say ? 0 : n * o.step;   // its own word, or its turn
      timed.push([row, wait, after], [row.querySelector("i"), wait, after + 0.1]);
    });
    settle();
  };

  window.reelTiles = (target, options) => {
    const host = el(target), o = { decimals: 1, unit: " %", step: 0.07, cols: 3, ...options };
    const rows = rowsOf(o).sort((a, b) => b.value - a.value);
    const most = Math.max(...rows.map((r) => Math.abs(r.value)), 1e-9);
    host.classList.add("tiles");
    host.style.setProperty("--cols", o.cols);
    host.innerHTML = "";
    rows.forEach((r, n) => {
      const tile = document.createElement("div");
      tile.className = `tile pop ${r.value >= 0 ? "up" : "down"}`;
      tile.style.setProperty("--heat", (0.2 + 0.8 * Math.abs(r.value) / most).toFixed(3));
      tile.innerHTML = `<b>${logoOf(r.logo, r.name)}${r.name}</b><span>${signed(r.value, o.decimals, o.unit)}</span>`;
      host.appendChild(tile);
      timed.push([tile, o, n * o.step]);
    });
    settle();
  };

  window.reelStreak = (target, options) => {
    const host = el(target), o = { days: 10, run: 0, ...options };
    const given = (window.SERIES || {})[o.symbol];
    if (!given) throw new Error(`reelStreak: no series for ${o.symbol} in data/series.js (make reeldata)`);
    const daily = given.daily.filter((r) => !o.day || r[0] <= o.day);
    const moves = daily.slice(-o.days).map((r, n, list) => {
      const before = daily[daily.length - list.length + n - 1][1];
      return { day: r[0], value: (r[1] / before - 1) * 100 };
    });
    const most = Math.max(...moves.map((m) => Math.abs(m.value)), 1e-9);
    host.classList.add("streak");
    host.innerHTML = "";
    moves.forEach((m, n) => {
      const marked = n >= moves.length - o.run;
      const col = document.createElement("div");
      col.className = `streak-day${marked ? " marked" : ""} ${m.value >= 0 ? "up" : "down"}`;
      const size = Math.max(4, (Math.abs(m.value) / most) * 100);
      col.innerHTML = `<span class="streak-half top">${m.value >= 0 ? `<em class="fade">${marked ? "+" + number(m.value, 1) : ""}</em><i style="height:${size}%"></i>` : ""}</span>`
        + `<span class="streak-half bottom">${m.value < 0 ? `<i style="height:${size}%"></i><em class="fade">${marked ? "−" + number(-m.value, 1) : ""}</em>` : ""}</span>`
        + `<small>${Number(m.day.slice(8))}</small>`;
      host.appendChild(col);
      const wait = marked ? (o.run_say !== undefined ? { say: o.run_say } : o) : o;
      const after = marked && o.run_say !== undefined ? (n - (moves.length - o.run)) * 0.25 : n * 0.08;
      timed.push([col.querySelector("i"), wait, after]);
      for (const em of col.querySelectorAll("em")) timed.push([em, wait, after + 0.3]);
    });
    if (o.run && o.label) {
      const tag = document.createElement("span");
      tag.className = "streak-tag pop";
      tag.textContent = o.label;
      tag.style.setProperty("--run", o.run / moves.length);
      host.appendChild(tag);
      timed.push([tag, o.run_say !== undefined ? { say: o.run_say } : o, o.run * 0.25 + 0.2]);
    }
    settle();
  };

  // --- Joined to the reel's clock ----------------------------------------------------------------
  const setupBefore = window.slideSetup, atBefore = window.slideAt;
  window.slideSetup = () => {
    setupBefore?.();
    for (const chart of lines) setupLine(chart);
    settle();
  };
  window.slideAt = (seconds) => {
    atBefore?.(seconds);
    for (const chart of lines) drawLine(chart, seconds);
  };
  window.addEventListener("load", () => { for (const chart of lines) drawLine(chart, 60); });
})();
