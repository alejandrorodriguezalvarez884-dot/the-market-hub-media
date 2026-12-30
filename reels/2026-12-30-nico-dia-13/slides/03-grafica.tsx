// Nvidia on Tuesday 29 and Wednesday 30 Dec 2026, every 5-minute bar (Yahoo Finance, data/nvda.json, made of data/series.js): Tuesday
// opens at 142.87 $ (Nico's buy, the session's high) and closes at 140.10 (daily close 140.11); Wednesday opens at 138.81 and is 137.66
// at 15:46 in Madrid. Per AP (Stock Titan, 29 Dec), chips lost ground ahead of the US limits on China's access to advanced chips; the
// bill becomes law on Friday and China threatened "resolute countermeasures". The brother-in-law's offer is the character's.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";
import nv from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("Ayer", 2.6)), b = ease(useProgress("abre", 1.0));
  const W = 850, H = 360, L = 80, T = 30, B = 84;
  const tue = nv.tue as number[], wed = nv.wed as number[];
  const top = 143.6, bottom = 136.8;
  const X0 = (i: number) => L + (i / (tue.length - 1)) * 540;
  const X1 = (i: number) => L + 580 + (i / Math.max(1, wed.length - 1)) * 120;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const yB = Y(142.87);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  const lastWed = wed[wed.length - 1];
  return (
    <Frame day={13} purse={{ worth: "2.375 €", note: "+8,0 %", tone: "g" }} mood={b > 0.5 ? "flat" : "doubt"} title={<>Compra <span className="y">en lo más alto</span></>} src="Nvidia, 5 min., martes 29 y miércoles 30, 15:46. Yahoo Finance; AP en Stock Titan.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[142, 140, 138].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 30} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" {...mono} fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <line x1={L + 560} x2={L + 560} y1={T - 10} y2={H - B + 6} stroke="rgba(255,246,229,0.16)" strokeWidth="2" strokeDasharray="4 6" />
        <text x={L + 6} y={H - B + 30} {...mono} fontSize="17" fill="#b9b4dc">MARTES 29</text>
        <text x={X1(0) - 2} y={H - B + 30} {...mono} fontSize="17" fill="#b9b4dc">HOY</text>
        <line x1={L} x2={W - 30} y1={yB} y2={yB} stroke={AMBER} strokeWidth="2.5" strokeDasharray="8 7" opacity={0.9 * a} />
        <text x={L + 300} y={yB - 10} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" fill={AMBER} opacity={a}>Compra 142,87 $</text>
        {a > 0 && <polyline points={path(tue, X0, a * (tue.length - 1))} fill="none" stroke={DOWN} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {a >= 1 && <text x={X0(tue.length - 1) - 10} y={Y(tue[tue.length - 1]) + 34} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={DOWN}>140,11</text>}
        {b > 0 && <polyline points={path(wed, X1, b * (wed.length - 1))} fill="none" stroke={SKY} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {b >= 1 && <><circle cx={X1(wed.length - 1)} cy={Y(lastWed)} r="8" fill={DOWN} stroke="#0f0d26" strokeWidth="3" />
          <text x={X1(wed.length - 1)} y={Y(lastWed) - 18} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill="#fff6e5">137,66</text></>}
      </svg>
      <In say="ley" tilt={-3} className="tag" style={{ left: 160, top: 212, fontSize: 16, background: "#ff5a4d", color: "#15132b" }}>Viernes: la ley de chips con China</In>
      <In say="contramedidas." tilt={2} className="tag" style={{ left: 330, top: 72, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Pekín amenaza con contramedidas</In>
      <In say="freidora." tilt={3} className="tag amber" style={{ left: 190, top: 312, fontSize: 17, zIndex: 3 }}>Cuñado: «Te doy 10 € por la freidora»</In>
    </Frame>
  );
};
