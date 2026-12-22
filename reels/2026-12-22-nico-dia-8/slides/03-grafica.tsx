// Nvidia on Monday 21 Dec 2026 (every 5-minute bar, 15:30 to 22:00 in Madrid; the last point is the daily close, 141.44 $) and on
// Tuesday 22 Dec to 15:45 (opens at 135.02 $, the first 5-minute bar; 135.47 at 15:45): Yahoo Finance, data/nvda.json, made of
// data/series.js. 135.02 / 141.44 - 1 = -4.5 %, the gap. The House passed the AI chip export bills on Monday 21 Dec, 331 to 0; they
// go to President Trump (CNBC, 22 Dec). The chip fund SMH: 465.93 -> 441.48 at 15:45 (-5.2 %).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, UP, ease } from "../../../remotion/src/series/nico/nico";
import nv from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("cerró", 1.6)), c = ease(useProgress("Hoy", 1.2));
  const gap = ease(useProgress("medio.", 0.6));
  const W = 850, H = 360, L = 80, R = 160, T = 26, B = 40;
  const mon = nv.mon as number[], tue = nv.tue as number[];
  const top = 146, bottom = 126;
  const monW = W - L - R - 170, gapW = 90;
  const XM = (i: number) => L + (i / (mon.length - 1)) * monW;
  const XT = (i: number) => L + monW + gapW + (i / Math.max(1, tue.length - 1)) * 70;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const mU = Math.max(0, a * (mon.length - 1)), tU = c * (tue.length - 1);
  const yC = Y(mon[mon.length - 1]), yO = Y(tue[0]);
  const xC = XM(mon.length - 1), xO = XT(0);
  return (
    <Frame day={8} purse={{ worth: "1.819 €", note: "+7,0 %", tone: "g" }} mood={c > 0.3 ? "wow" : "flat"} title={<>Nvidia: <span className="y">el hueco</span></>} src="Nvidia, barras de 5 min., lunes 21 15:30 a martes 22 15:45. Yahoo Finance; CNBC.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[145, 140, 135, 130].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 40} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <rect x={xC + 6} y={yC} width={xO - xC - 12} height={yO - yC} fill="rgba(255,90,77,0.2)" stroke={DOWN} strokeDasharray="6 6" strokeWidth="2" opacity={gap} />
        <text x={L + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">LUNES</text>
        <text x={xO - 10} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">HOY</text>
        {mU > 0 && <polyline points={path(mon, XM, mU)} fill="none" stroke={AMBER} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {a >= 1 && <><circle cx={xC} cy={yC} r="8" fill={AMBER} stroke="#0f0d26" strokeWidth="3" />
          <text x={xC - 4} y={yC - 16} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={UP}>Cierre 141,44 $</text></>}
        {c > 0 && <polyline points={path(tue, XT, tU)} fill="none" stroke={DOWN} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {c > 0 && <><circle cx={xO} cy={yO} r="8" fill={DOWN} stroke="#0f0d26" strokeWidth="3" />
          <text x={xO - 6} y={yO + 34} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={DOWN}>135,02 $</text></>}
      </svg>
      <In say="Cámara" tilt={-3} className="tag" style={{ left: 96, top: 246, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Cámara de EE. UU.: 331 a 0 · chips para China</In>
      <In say="China." tilt={2} className="tag" style={{ left: 120, top: 290, fontSize: 16, background: AMBER, color: "#15132b" }}>Ahora, a la firma de Trump</In>
      <In say="medio." tilt={-4} className="tag" style={{ left: 650, top: 40, fontSize: 22, background: DOWN, color: "#15132b" }}><Logo name="nvidia" size={24} /> −4,5 %</In>
    </Frame>
  );
};
