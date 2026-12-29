// Nvidia on Monday 28 and Tuesday 29 Dec 2026, every 5-minute bar (Yahoo Finance, data/nvda.json, made of data/series.js): Monday opens
// at 139.40 $ (Nico's buy) and closes at 141.85; Tuesday opens at 142.87 and is 141.34 at 15:47 in Madrid. Chip stocks recovered their
// early losses on Monday and Nvidia ended higher (Investing.com in Yahoo Finance, 28 Dec); the bill becomes law without Trump's
// signature. The brother-in-law's line is the character's.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";
import nv from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("Ayer", 2.4)), b = ease(useProgress("abre", 1.0));
  const W = 850, H = 360, L = 80, T = 30, B = 40;
  const mon = nv.mon as number[], tue = nv.tue as number[];
  const top = 143.5, bottom = 138;
  const X0 = (i: number) => L + (i / (mon.length - 1)) * 540;
  const X1 = (i: number) => L + 580 + (i / Math.max(1, tue.length - 1)) * 120;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const yB = Y(139.4);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  const lastTue = tue[tue.length - 1];
  return (
    <Frame day={12} purse={{ worth: "2.321 €", note: "+10,5 %", tone: "g" }} mood={b > 0.5 ? "doubt" : "wow"} title={<>Remonta <span className="y">el lunes</span></>} src="Nvidia, 5 min., lunes 28 y martes 29, 15:47. Yahoo Finance; Investing.com.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[142, 140].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 30} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" {...mono} fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <line x1={L + 560} x2={L + 560} y1={T - 10} y2={H - B + 6} stroke="rgba(255,246,229,0.16)" strokeWidth="2" strokeDasharray="4 6" />
        <text x={L + 6} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">LUNES 28</text>
        <text x={X1(0) - 2} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">HOY</text>
        <line x1={L} x2={W - 30} y1={yB} y2={yB} stroke={AMBER} strokeWidth="2.5" strokeDasharray="8 7" opacity={0.9 * a} />
        <text x={L + 170} y={yB + 28} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" fill={AMBER} opacity={a}>Compra 139,40 $</text>
        {a > 0 && <polyline points={path(mon, X0, a * (mon.length - 1))} fill="none" stroke={UP} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {a >= 1 && <text x={X0(mon.length - 1) - 30} y={Y(mon[mon.length - 1]) - 40} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={UP}>141,85</text>}
        {b > 0 && <polyline points={path(tue, X1, b * (tue.length - 1))} fill="none" stroke={SKY} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {b >= 1 && <><circle cx={X1(tue.length - 1)} cy={Y(lastTue)} r="8" fill={DOWN} stroke="#0f0d26" strokeWidth="3" />
          <text x={X1(tue.length - 1)} y={Y(lastTue) + 34} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill="#fff6e5">141,34</text>
          <text x={X1(0)} y={Y(tue[0]) - 16} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={SKY}>142,87</text></>}
      </svg>
      <In say="encima" tilt={-3} className="tag" style={{ left: 120, top: 30, fontSize: 17, background: "#ff5a4d", color: "#15132b" }}>Abre con la ley de China encima</In>
      <In say="recuperaron" tilt={2} className="tag" style={{ left: 420, top: 214, fontSize: 17, background: "#2fd08a", color: "#15132b" }}>Los chips recuperan lo perdido</In>
      <In say="contaba." tilt={3} className="tag amber" style={{ left: 300, top: 296, fontSize: 17, zIndex: 3 }}>Cuñado: «¿Veis? No contaba»</In>
    </Frame>
  );
};
