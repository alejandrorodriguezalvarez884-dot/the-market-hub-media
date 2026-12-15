// Oracle since Nico bought it: every 5-minute bar from the first of Mon 14 Dec 2026 (101.38 $) to 15:45 in Madrid on Tue 15 Dec,
// in % from the buy (Yahoo Finance; data/orcl.json, from data/series.js). Monday's last bar 98.62 (-2.7 %), lowest -3.3 %;
// Tuesday's first bar 108.44 (+7.0 %), 107.52 at 15:45 (+6.1 %): +9.0 % over Monday's close (98.60). Results Monday night (CNBC).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, UP, ease, es } from "../../../remotion/src/series/nico/nico";
import orcl from "../data/orcl.json";

export default () => {
  const a = ease(useProgress("Esto", 1.0)), b = ease(useProgress("lunes", 1.8)), c = ease(useProgress("salto", 0.8));
  const W = 850, H = 360, L = 74, R = 150, T = 26, B = 40;
  const pct: number[] = orcl.pct, n = pct.length, mon: number = orcl.mon_bars;
  const top = 8, bottom = -4;
  const X = (i: number) => L + (i < mon ? (i / (mon - 1)) * 0.72 : 0.8 + ((i - mon) / Math.max(1, n - 1 - mon)) * 0.2) * (W - L - R);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const upto = Math.min(n - 1, Math.max(1, a * 6 + b * (mon - 1 - 6) + c * (n - mon)));
  const last = Math.floor(upto);
  const seg = (from: number, to: number) => {
    const pts: string[] = [];
    for (let i = from; i <= Math.min(to, last); i++) pts.push(`${X(i).toFixed(1)},${Y(pct[i]).toFixed(1)}`);
    if (last < to && last >= from && last + 1 <= to) { const f = upto - last; const xi = X(last) + (X(last + 1) - X(last)) * f; const yi = pct[last] + (pct[last + 1] - pct[last]) * f; pts.push(`${xi.toFixed(1)},${Y(yi).toFixed(1)}`); }
    return pts.join(" ");
  };
  const headI = upto, li = Math.floor(headI), f = headI - li;
  const head = li < n - 1 ? pct[li] + (pct[li + 1] - pct[li]) * f : pct[n - 1];
  const hx = li < n - 1 ? X(li) + (X(li + 1) - X(li)) * f : X(n - 1);
  return (
    <Frame day={3} purse={{ worth: "1.189 €", note: "−0,9 %", tone: "r" }} mood={c > 0.3 ? "wow" : "doubt"} title={<>Oracle desde que <span className="y">la compró</span></>} src="Barras de 5 min., lunes 14 15:30 a martes 15 15:45. Yahoo Finance; CNBC.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[8, 4, 0, -4].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v > 0 ? `+${v}` : es(v)} %</text>
          </g>
        ))}
        <rect x={X(mon - 1) + 6} y={T} width={X(mon) - X(mon - 1) - 12} height={H - T - B} fill="rgba(111,183,255,0.10)" />
        <text x={L} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">LUNES 15:30</text>
        <text x={X(mon) - 4} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">MARTES</text>
        <polyline points={seg(0, mon - 1)} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        {last >= mon && <polyline points={seg(mon, n - 1)} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        <circle cx={hx} cy={Y(head)} r="10" fill={AMBER} stroke="#0f0d26" strokeWidth="4" />
        <text x={hx + 16} y={Y(head) + 9} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="26" fill={head >= 0 ? UP : DOWN}>{head >= 0 ? "+" : ""}{es(head, 1)} %</text>
        <text x={L + 330} y={Y(0) - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#fff6e5" opacity="0.7">COMPRA 101,38 $</text>
      </svg>
      <In say="debajo" tilt={-3} className="tag" style={{ left: 300, top: 116, background: DOWN, color: "#15132b", fontSize: 20 }}>Cierre lunes · −2,7 %</In>
      <In say="resultados," tilt={4} className="tag amber" style={{ left: 520, top: 238, fontSize: 19 }}>Resultados</In>
      <In say="línea." tilt={3} className="tag" style={{ left: 120, top: 40, fontSize: 19, background: "#fff6e5", color: "#15132b" }}>Cuñado: en línea</In>
    </Frame>
  );
};
