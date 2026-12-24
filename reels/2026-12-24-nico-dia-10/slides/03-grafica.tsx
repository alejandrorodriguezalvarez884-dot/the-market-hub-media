// Nvidia from Tuesday 22 to Thursday 24 Dec 2026, every 5-minute bar (Yahoo Finance, data/nvda.json, made of data/series.js):
// Tuesday opens at 135.02 $ and ends at the official close 134.93 (-4.6 % on Monday's 141.44: the chip export bills, passed on
// Monday); Wednesday opens at 134.50 (Nico's buy) and closes at 140.81 (+4.4 %); Thursday 142.61 at 15:46 in Madrid. Anthropic
// rose 10.9 % on Wednesday to 152.91 (Yahoo Finance; Yahoo Finance live, 23 Dec). Chips led Wednesday's rally after Tuesday's fall,
// and the US and China extend their trade truce six months (24/7 Wall St., 24 Dec).
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, UP, ease } from "../../../remotion/src/series/nico/nico";
import nv from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("tumbó", 1.6)), b = ease(useProgress("recuperaron:", 1.8)), c = ease(useProgress("tregua", 0.8));
  const W = 850, H = 360, L = 80, T = 30, B = 40;
  const tue = nv.tue as number[], wed = nv.wed as number[], thu = nv.thu as number[];
  const top = 144, bottom = 133;
  const dayW = 300, gap = 16;
  const X0 = (i: number) => L + (i / (tue.length - 1)) * dayW;
  const X1 = (i: number) => L + dayW + gap + (i / (wed.length - 1)) * dayW;
  const X2 = (i: number) => L + 2 * (dayW + gap) + (i / Math.max(1, thu.length - 1)) * 60;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const yB = Y(134.5);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  return (
    <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood={b > 0.4 ? "wow" : "doubt"} title={<>Nvidia: <span className="y">tres días</span></>} src="Nvidia, 5 min., martes 22 a jueves 24, 15:46. Yahoo Finance; 24/7 Wall St.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[142, 139, 136].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 30} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" {...mono} fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        {[L + dayW + gap / 2, L + 2 * dayW + gap * 1.5].map((x) => <line key={x} x1={x} x2={x} y1={T - 10} y2={H - B + 6} stroke="rgba(255,246,229,0.16)" strokeWidth="2" strokeDasharray="4 6" />)}
        <text x={L + 6} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">MARTES</text>
        <text x={X1(0) + 6} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">MIÉRCOLES</text>
        <text x={X2(0) - 2} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">HOY</text>
        {b > 0 && <><line x1={X1(0)} x2={W - 30} y1={yB} y2={yB} stroke={AMBER} strokeWidth="2.5" strokeDasharray="8 7" opacity={0.9 * b} />
          <text x={X1(0) + 8} y={yB + 26} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" fill={AMBER} opacity={b}>Compra 134,50 $</text></>}
        {a > 0 && <polyline points={path(tue, X0, a * (tue.length - 1))} fill="none" stroke={DOWN} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {a >= 1 && <text x={X0(tue.length - 1) - 6} y={Y(tue[tue.length - 1]) + 32} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={DOWN}>−4,6 %</text>}
        {b > 0 && <polyline points={path(wed, X1, b * (wed.length - 1))} fill="none" stroke={UP} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {b >= 1 && <text x={X1(wed.length - 1) - 4} y={Y(wed[wed.length - 1]) - 16} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={UP}>+4,4 %</text>}
        {c > 0 && <polyline points={path(thu, X2, c * (thu.length - 1))} fill="none" stroke={UP} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {c >= 1 && <><circle cx={X2(thu.length - 1)} cy={Y(thu[thu.length - 1])} r="8" fill={UP} stroke="#0f0d26" strokeWidth="3" />
          <text x={X2(thu.length - 1)} y={Y(thu[thu.length - 1]) - 16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={UP}>142,61</text></>}
      </svg>
      <In say="ley" tilt={-3} className="tag" style={{ left: 100, top: 24, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>La ley de los chips</In>
      <In say="once." tilt={3} className="tag" style={{ left: 110, top: 72, fontSize: 18, background: UP, color: "#15132b" }}><Logo name="anthropic" size={20} /> Anthropic +10,9 %</In>
      <In say="tregua" tilt={-3} className="tag amber" style={{ left: 100, top: 122, fontSize: 16 }}>Tregua EE. UU.–China: +6 meses</In>
    </Frame>
  );
};
