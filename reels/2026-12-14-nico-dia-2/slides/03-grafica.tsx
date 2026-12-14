// Nvidia since Nico bought it: every 5-minute bar from the first of Fri 11 Dec 2026 (125.73 $) to 15:46 in Madrid on Mon 14 Dec,
// in % from the buy (Yahoo Finance; data/nvda.json, from data/series.js). Friday's lowest bar, 124.38 at 15:55 in Madrid (-1.1 %);
// Friday's close 127.53 (+1.4 %). The line is drawn as the voice tells it.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, UP, ease, es } from "../../../remotion/src/series/nico/nico";
import nvda from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("Esto", 1.2)), b = ease(useProgress("viernes", 1.6)), c = ease(useProgress("hoy", 0.8));
  const W = 850, H = 360, L = 74, R = 150, T = 26, B = 40;
  const pct: number[] = nvda.pct, n = pct.length, fri: number = nvda.fri_bars;
  const top = 4, bottom = -2;
  const X = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const lowI = pct.indexOf(Math.min(...pct.slice(0, fri)));
  const upto = Math.max(1, a * (lowI + 2) + b * (fri - 1 - lowI - 2) + c * (n - fri));
  const last = Math.floor(upto);
  const pts = pct.slice(0, last + 1).map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
  const head = last < n - 1 ? pct[last] + (pct[last + 1] - pct[last]) * (upto - last) : pct[n - 1];
  pts.push(`${X(upto).toFixed(1)},${Y(head).toFixed(1)}`);
  return (
    <Frame day={2} purse={{ worth: "1.132 €", note: "+2,9 %", tone: "g" }} mood={b < 0.2 ? "doubt" : "happy"} title={<>Nvidia desde que <span className="y">la compró</span></>} src="Barras de 5 min., viernes 11 15:30 a lunes 14 15:46. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[4, 2, 0, -2].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v > 0 ? `+${v}` : es(v)} %</text>
          </g>
        ))}
        <line x1={X(fri - 0.5)} x2={X(fri - 0.5)} y1={T} y2={H - B} stroke="rgba(255,246,229,0.25)" strokeWidth="2" strokeDasharray="4 6" />
        <text x={L} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">VIERNES 15:30</text>
        <text x={X(fri - 0.5) + 8} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">LUNES</text>
        <polyline points={pts.join(" ")} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={X(upto)} cy={Y(head)} r="10" fill={AMBER} stroke="#0f0d26" strokeWidth="4" />
        <text x={X(upto) + 16} y={Y(head) + 9} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="26" fill={head >= 0 ? UP : DOWN}>{head >= 0 ? "+" : ""}{es(head, 1)} %</text>
        <text x={L + 6} y={Y(0) - 10} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#fff6e5" opacity="0.7">COMPRA 125,73 $</text>
      </svg>
      <In say="veinticinco" tilt={-3} className="tag" style={{ left: X(lowI) + 10, top: Y(pct[lowI]) + 14, background: DOWN, color: "#15132b", fontSize: 21 }}>15:55 · −1,1 %</In>
      <In say="fideos" tilt={3} className="tag amber" style={{ left: 300, top: 36, fontSize: 19 }}>Fideos fríos: terminados</In>
    </Frame>
  );
};
