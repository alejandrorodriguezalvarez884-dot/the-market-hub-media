// Nvidia since Nico first bought it: every 5-minute bar from the first of Fri 11 Dec 2026 (125.73 $) to 15:45 in Madrid on Thu 17 Dec,
// in % from that first buy (Yahoo Finance; data/nvda.json, from data/series.js). Second buy at the first bar of Tue 15 Dec, 122.93 $;
// third at the first bar of Wed 16 Dec, 123.15 $; Tuesday's close 119.22, its lowest close since May 2025 (Yahoo Finance live,
// 15 Dec); 133.75 at 15:45 (+6.4 % from the first buy).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, UP, ease, es } from "../../../remotion/src/series/nico/nico";
import nvda from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("Nvidia", 2.4)), b = ease(useProgress("martes,", 1.2)), c = ease(useProgress("Hoy,", 1.2));
  const m = ease(useProgress("compras.", 0.6));
  const W = 850, H = 360, L = 74, R = 130, T = 26, B = 40;
  const pct: number[] = nvda.pct, n = pct.length, s: number[] = nvda.starts;
  const top = 8, bottom = -7;
  const X = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const upto = Math.min(n - 1, Math.max(1, a * (s[3] - 1) + b * (s[4] - s[3]) + c * (n - s[4])));
  const last = Math.floor(upto), f = upto - last;
  const pts: string[] = [];
  for (let i = 0; i <= last; i++) pts.push(`${X(i).toFixed(1)},${Y(pct[i]).toFixed(1)}`);
  const head = last < n - 1 ? pct[last] + (pct[last + 1] - pct[last]) * f : pct[n - 1];
  const hx = last < n - 1 ? X(last) + (X(last + 1) - X(last)) * f : X(n - 1);
  pts.push(`${hx.toFixed(1)},${Y(head).toFixed(1)}`);
  const labels: [number, string][] = [[s[0], "VIE"], [s[1], "LUN"], [s[2], "MAR"], [s[3], "MIÉ"], [s[4], "HOY"]];
  const buys: [number, string, number, number][] = [[0, "1.ª · 125,73", 16, 26], [nvda.buy2_i, "2.ª · 122,93", -150, 34], [nvda.buy3_i, "3.ª · 123,15", -130, -24]];
  return (
    <Frame day={5} purse={{ worth: "1.511 €", note: "+7,9 %", tone: "g" }} mood={c > 0.3 ? "wow" : b > 0.5 ? "doubt" : "flat"} title={<>Nvidia y <span className="y">sus tres compras</span></>} src="Barras de 5 min., viernes 11 15:30 a jueves 17 15:45. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[5, 0, -5].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v > 0 ? `+${v}` : es(v)} %</text>
          </g>
        ))}
        {labels.map(([i, d]) => <g key={d}><line x1={X(i)} x2={X(i)} y1={T} y2={H - B} stroke="rgba(255,246,229,0.08)" strokeWidth="2" /><text x={X(i) + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">{d}</text></g>)}
        <polyline points={pts.join(" ")} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={hx} cy={Y(head)} r="10" fill={AMBER} stroke="#0f0d26" strokeWidth="4" />
        <text x={hx + 14} y={Y(head) + 9} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24" fill={head >= 0 ? UP : DOWN}>{head >= 0 ? "+" : ""}{es(head, 1)} %</text>
        {buys.map(([i, label, dx, dy]) => (
          <g key={label} opacity={m}><circle cx={X(i)} cy={Y(pct[i])} r={12 * m} fill={SKY} stroke="#0f0d26" strokeWidth="4" /><text x={X(i) + dx} y={Y(pct[i]) + dy} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="15" fill={SKY}>{label}</text></g>
        ))}
      </svg>
      <In say="bajo" tilt={-3} className="tag" style={{ left: 100, top: 262, background: DOWN, color: "#15132b", fontSize: 17 }}>Mínimo desde mayo de 2025</In>
    </Frame>
  );
};
