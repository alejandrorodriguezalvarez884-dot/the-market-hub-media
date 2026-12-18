// Nvidia and Micron since Thursday's open: every 5-minute bar from the first of Thu 17 Dec 2026 (NVDA 131.84 $, MU 819.78 $) to
// 15:45 in Madrid on Fri 18 Dec, in % from that first bar (Yahoo Finance; data/chips.json, from data/series.js). Micron reported
// after Thursday's close (CNBC). 100 euros at Thursday's open (1.0705) in Micron would be 96 euros at 15:45 on Friday (788.29 $,
// EURUSD 1.0680); in Nvidia, the 0.812 shares he bought, 103 euros (135.79 $).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, UP, ease, es } from "../../../remotion/src/series/nico/nico";
import chips from "../data/chips.json";

export default () => {
  const a = ease(useProgress("Las dos", 2.2)), c = ease(useProgress("Hoy abre", 1.0));
  const night = ease(useProgress("noche,", 0.5));
  const W = 850, H = 360, L = 74, R = 180, T = 26, B = 40;
  const n = chips.n, fi = chips.fri_i;
  const top = 6, bottom = -5;
  // Thursday takes most of the width; the night gap; Friday's few bars after it
  const gapW = 70;
  const X = (i: number) => (i < fi ? L + (i / (fi - 1)) * (W - L - R - gapW - 60) : L + (W - L - R - 60) + ((i - fi) / Math.max(1, n - 1 - fi)) * 60);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const upto = Math.min(n - 1, a * (fi - 1) + c * (n - fi));
  const line = (pct: number[]) => {
    const last = Math.floor(upto), f = upto - last;
    const pts: string[] = [];
    for (let i = 0; i <= last; i++) pts.push(`${X(i).toFixed(1)},${Y(pct[i]).toFixed(1)}`);
    const head = last < n - 1 ? pct[last] + (pct[last + 1] - pct[last]) * f : pct[n - 1];
    const hx = last < n - 1 && last + 1 !== fi ? X(last) + (X(last + 1) - X(last)) * f : X(last);
    return { pts, head: last + 1 === fi && f > 0 ? pct[last] : head, hx };
  };
  const nv = line(chips.NVDA.pct), mu = line(chips.MU.pct);
  const split = (pts: string[]) => [pts.slice(0, fi).join(" "), pts.slice(fi).join(" ")];
  const [nv1, nv2] = split(nv.pts), [mu1, mu2] = split(mu.pts);
  return (
    <Frame day={6} purse={{ worth: "1.637 €", note: "+9,1 %", tone: "g" }} mood={c > 0.5 ? "wow" : "flat"} title={<>Nvidia y Micron, <span className="y">desde ayer</span></>} src="Barras de 5 min., jueves 17 15:30 a viernes 18 15:45. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[5, 0, -5].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v > 0 ? `+${v}` : es(v)} %</text>
          </g>
        ))}
        <rect x={X(fi - 1) + 8} y={T} width={X(fi) - X(fi - 1) - 16} height={H - T - B} fill="rgba(111,183,255,0.10)" opacity={night} />
        <text x={L + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">JUE</text>
        <text x={X(fi)} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">HOY</text>
        <polyline points={mu1} fill="none" stroke={SKY} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={mu2} fill="none" stroke={SKY} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={nv1} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={nv2} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={nv.hx} cy={Y(nv.head)} r="9" fill={AMBER} stroke="#0f0d26" strokeWidth="4" />
        <circle cx={mu.hx} cy={Y(mu.head)} r="9" fill={SKY} stroke="#0f0d26" strokeWidth="4" />
        <text x={nv.hx + 14} y={Y(nv.head) + 8} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={nv.head >= 0 ? UP : DOWN}>Nvidia {nv.head >= 0 ? "+" : ""}{es(nv.head, 1)} %</text>
        <text x={mu.hx + 14} y={Y(mu.head) + 8} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={mu.head >= 0 ? UP : DOWN}>Micron {mu.head >= 0 ? "+" : ""}{es(mu.head, 1)} %</text>
      </svg>
      <In say="resultados." tilt={-3} className="tag" style={{ left: 470, top: 4, fontSize: 16, background: "#fff6e5", color: "#15132b" }}>Micron: resultados</In>
      <In say="serían" how="rise" className="card" style={{ left: 90, top: 214, width: 250, padding: "8px 18px" }}>
        <span className="lab">100 € en Micron</span><span className="num sm" style={{ fontSize: 40, color: "#d1402f" }}>96 €</span>
      </In>
      <In say="son" how="rise" className="card" style={{ left: 355, top: 214, width: 250, padding: "8px 18px" }}>
        <span className="lab">100 € en Nvidia</span><span className="num sm" style={{ fontSize: 40, color: "#16915a" }}>103 €</span>
      </In>
    </Frame>
  );
};
