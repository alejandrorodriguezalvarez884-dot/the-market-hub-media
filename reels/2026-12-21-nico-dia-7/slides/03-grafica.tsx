// Anthropic from Friday's open to 15:45 in Madrid on Monday: every 5-minute bar (Yahoo Finance; data/ant.json, made of
// data/series.js), with Friday's close (155.07 $, +12.8 % over Thursday's 137.50). At 21:45 in Madrid on Friday (the 20:45 UTC bar)
// it was 146.12; more than half of Friday's rise came in the last ten minutes, the closing auction where index funds buy (The
// Motley Fool, 18 Dec). Monday, its first day in the Nasdaq 100 (Yahoo Finance, 21 Dec): opens at 146.59, 142.22 at 15:45 (-8.3 %).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, UP, ease } from "../../../remotion/src/series/nico/nico";
import ant from "../data/ant.json";

export default () => {
  const a = ease(useProgress("viernes", 2.4)), c = ease(useProgress("Hoy,", 1.0));
  const W = 850, H = 360, L = 80, R = 150, T = 26, B = 40;
  const n = ant.n, mi = ant.mon_i, p = ant.price;
  const top = 160, bottom = 135;
  const monW = 90, gapW = 40;
  const X = (i: number) => (i < mi ? L + (i / (mi - 1)) * (W - L - R - monW - gapW) : W - R - monW + ((i - mi) / Math.max(1, n - 1 - mi)) * monW);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const upto = Math.min(n - 1, a * (mi - 1) + c * (n - mi));
  const last = Math.floor(upto), f = upto - last;
  const pts: string[] = [];
  for (let i = 0; i <= last; i++) pts.push(`${X(i).toFixed(1)},${Y(p[i]).toFixed(1)}`);
  const jump = last + 1 === mi;
  const head = last < n - 1 && !jump ? p[last] + (p[last + 1] - p[last]) * f : p[last];
  const hx = last < n - 1 && !jump ? X(last) + (X(last + 1) - X(last)) * f : X(last);
  if (last < n - 1 && !jump) pts.push(`${hx.toFixed(1)},${Y(head).toFixed(1)}`);
  const fri = pts.slice(0, mi).join(" "), mon = pts.slice(mi).join(" ");
  const ten = ease(useProgress("diez", 0.5));
  return (
    <Frame day={7} purse={{ worth: "1.802 €", note: "+12,6 %", tone: "g" }} mood={c > 0.5 ? "wow" : "flat"} title={<>Anthropic: <span className="y">viernes y hoy</span></>} src="Anthropic, barras de 5 min., viernes 18 15:30 a lunes 21 15:45. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[155, 145, 135].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 20} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <rect x={X(mi - 7)} y={T} width={X(mi - 1) - X(mi - 7)} height={H - T - B} fill="rgba(255,176,32,0.14)" opacity={ten} />
        <text x={L + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">VIE</text>
        <text x={X(mi)} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">HOY</text>
        <polyline points={fri} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        {mon && <polyline points={mon} fill="none" stroke={DOWN} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        <circle cx={hx} cy={Y(head)} r="9" fill={last >= mi ? DOWN : AMBER} stroke="#0f0d26" strokeWidth="4" />
        <text x={hx + 14} y={Y(head) + 8} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="22" fill={last >= mi ? DOWN : UP}>{head.toFixed(2).replace(".", ",")} $</text>
      </svg>
      <In say="cuñado" tilt={-3} className="tag" style={{ left: 96, top: 262, fontSize: 16, background: "#fff6e5", color: "#15132b" }}><Logo name="anthropic" size={22} /> Cuñado: «la compran todos los fondos»</In>
      <In say="trece" tilt={3} className="tag" style={{ left: 200, top: 30, fontSize: 20, background: UP, color: "#15132b" }}>Viernes · +12,8 %</In>
      <In say="ocho." tilt={-3} className="tag" style={{ left: 620, top: 100, fontSize: 20, background: DOWN, color: "#15132b" }}>Hoy · −8,3 %</In>
    </Frame>
  );
};
