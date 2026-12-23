// Anthropic on Tuesday 22 Dec 2026 (every 5-minute bar, 15:30 to 22:00 in Madrid; the last point is the official close, 137.85 $,
// -7.17 %) and on Wednesday 23 Dec to 15:47 (opens at 143.97 $, the first 5-minute bar; 146.01 at 15:47): Yahoo Finance, data/ant.json,
// made of data/series.js. Nico's buy: Tuesday's first bar, 145.56 $. Why it fell on Tuesday: the chip export bills dragged AI and
// chip stocks, and profit-taking (The Motley Fool, 22 Dec). 146.01 / 137.85 - 1 = +5.9 %. Trump on signing the bill: "We'll see"
// (ABC News, 23 Dec).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, UP, ease } from "../../../remotion/src/series/nico/nico";
import an from "../data/ant.json";

export default () => {
  const a = ease(useProgress("cayó", 1.8)), c = ease(useProgress("rebota", 1.0));
  const W = 850, H = 360, L = 80, R = 150, T = 30, B = 40;
  const tue = an.tue as number[], wed = an.wed as number[];
  const top = 152, bottom = 131;
  const tueW = W - L - R - 150, gapW = 70;
  const XM = (i: number) => L + (i / (tue.length - 1)) * tueW;
  const XT = (i: number) => L + tueW + gapW + (i / Math.max(1, wed.length - 1)) * 90;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const mU = Math.max(0, a * (tue.length - 1)), tU = c * (wed.length - 1);
  const yC = Y(tue[tue.length - 1]), xC = XM(tue.length - 1);
  const yN = Y(wed[wed.length - 1]), xN = XT(wed.length - 1);
  const yB = Y(145.56);
  return (
    <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood={c > 0.3 ? "wow" : "doubt"} title={<>Anthropic: <span className="y">ida y vuelta</span></>} src="Anthropic, 5 min., martes 22 a miércoles 23, 15:47. Yahoo Finance; Motley Fool; ABC.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[146, 142, 138, 134].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 30} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <line x1={L} x2={W - 30} y1={yB} y2={yB} stroke={AMBER} strokeWidth="2.5" strokeDasharray="8 7" opacity="0.9" />
        <text x={L + tueW * 0.55} y={yB - 10} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" fill={AMBER}>Compra 145,56 $</text>
        <text x={L + 6} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">MARTES</text>
        <text x={XT(0) - 4} y={H - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill="#b9b4dc">HOY</text>
        {mU > 0 && <polyline points={path(tue, XM, mU)} fill="none" stroke={DOWN} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {a >= 1 && <><circle cx={xC} cy={yC} r="8" fill={DOWN} stroke="#0f0d26" strokeWidth="3" />
          <text x={xC + 14} y={yC + 8} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={DOWN}>Cierre 137,85 $</text></>}
        {c > 0 && <polyline points={path(wed, XT, tU)} fill="none" stroke={UP} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {c >= 1 && <><circle cx={xN} cy={yN} r="8" fill={UP} stroke="#0f0d26" strokeWidth="3" />
          <text x={xN} y={yN - 16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={UP}>146,01 $</text></>}
      </svg>
      <In say="ley" tilt={-3} className="tag" style={{ left: 100, top: 8, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Martes: la ley de los chips arrastra a la IA</In>
      <In say="beneficios." tilt={2} className="tag" style={{ left: 130, top: 50, fontSize: 16, background: DOWN, color: "#15132b" }}><Logo name="anthropic" size={20} /> −7,2 % el martes</In>
      <In say="rebota" tilt={-4} className="tag" style={{ left: 640, top: 160, fontSize: 22, background: UP, color: "#15132b" }}>Hoy +5,9 %</In>
      <In say="veremos." tilt={3} className="tag amber" style={{ left: 560, top: 252, fontSize: 18 }}>Trump: «Ya veremos»</In>
    </Frame>
  );
};
