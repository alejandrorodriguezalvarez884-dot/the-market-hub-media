// Nvidia since Nico first bought it: every 5-minute bar from the first of Fri 11 Dec 2026 (125.73 $) to 15:45 in Madrid on Wed 16 Dec,
// in % from that first buy (Yahoo Finance; data/nvda.json, from data/series.js). Second buy at the first bar of Tue 15 Dec, 122.93 $
// (-2.2 %); Tuesday's close 119.22 (-5.2 %), its lowest close since May 2025 (Yahoo Finance live, 15 Dec); 122.48 at 15:45 (-2.6 %).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, UP, ease, es } from "../../../remotion/src/series/nico/nico";
import nvda from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("Nvidia", 2.2)), b = ease(useProgress("martes", 1.4)), c = ease(useProgress("Hoy", 1.0));
  const m1 = ease(useProgress("primera", 0.5)), m2 = ease(useProgress("barata.", 0.5));
  const W = 850, H = 360, L = 74, R = 130, T = 26, B = 40;
  const pct: number[] = nvda.pct, n = pct.length, s: number[] = nvda.starts, b2: number = nvda.buy2_i;
  const top = 4, bottom = -6;
  const X = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const upto = Math.min(n - 1, Math.max(1, a * (s[2] - 1) + b * (s[3] - s[2]) + c * (n - s[3])));
  const last = Math.floor(upto), f = upto - last;
  const pts: string[] = [];
  for (let i = 0; i <= last; i++) pts.push(`${X(i).toFixed(1)},${Y(pct[i]).toFixed(1)}`);
  const head = last < n - 1 ? pct[last] + (pct[last + 1] - pct[last]) * f : pct[n - 1];
  const hx = last < n - 1 ? X(last) + (X(last + 1) - X(last)) * f : X(n - 1);
  pts.push(`${hx.toFixed(1)},${Y(head).toFixed(1)}`);
  const labels: [number, string][] = [[s[0], "VIE"], [s[1], "LUN"], [s[2], "MAR"], [s[3], "HOY"]];
  return (
    <Frame day={4} purse={{ worth: "1.297 €", note: "−0,3 %", tone: "r" }} mood={c > 0.3 ? "happy" : b > 0.5 ? "doubt" : "flat"} title={<>Nvidia desde <span className="y">la primera compra</span></>} src="Barras de 5 min., viernes 11 15:30 a miércoles 16 15:45. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[4, 0, -4].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v > 0 ? `+${v}` : es(v)} %</text>
          </g>
        ))}
        {labels.map(([i, d]) => <g key={d}><line x1={X(i)} x2={X(i)} y1={T} y2={H - B} stroke="rgba(255,246,229,0.08)" strokeWidth="2" /><text x={X(i) + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">{d}</text></g>)}
        <polyline points={pts.join(" ")} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={hx} cy={Y(head)} r="10" fill={AMBER} stroke="#0f0d26" strokeWidth="4" />
        <text x={hx + 14} y={Y(head) + 9} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24" fill={head >= 0 ? UP : DOWN}>{head >= 0 ? "+" : ""}{es(head, 1)} %</text>
        <g opacity={m1}><circle cx={X(0)} cy={Y(0)} r={14 * m1} fill={SKY} stroke="#0f0d26" strokeWidth="4" /><text x={X(0) + 6} y={Y(-2.4)} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill={SKY}>1.ª · 125,73 $</text></g>
        <g opacity={m2}><circle cx={X(b2)} cy={Y(pct[b2])} r={14 * m2} fill={SKY} stroke="#0f0d26" strokeWidth="4" /><text x={X(b2) - 150} y={Y(pct[b2]) - 18} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill={SKY}>2.ª · 122,93 $</text></g>
      </svg>
      <In say="bajo" tilt={-3} className="tag" style={{ left: 330, top: 270, background: DOWN, color: "#15132b", fontSize: 18 }}>Mínimo desde mayo de 2025</In>
    </Frame>
  );
};
