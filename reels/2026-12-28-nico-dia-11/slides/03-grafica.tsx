// Nvidia on Thursday 24 Dec (half session) and Monday 28 Dec 2026, every 5-minute bar (Yahoo Finance, data/nvda.json, made of
// data/series.js): Thursday opens at 141.90 $ (Nico's buy) and closes at 141.83; Monday opens at 139.40 (-1.7 %) and is 138.26 at 15:47
// in Madrid. On Thursday Trump said he would sign the chip export bill; on Sunday that he will let it become law without his signature
// (CNBC, 27 and 28 Dec); it becomes law on 1 Jan and bars licences to sell China the most powerful AI chips (Stock Analysis, 28 Dec).
// The brother-in-law's line is the character's.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";
import nv from "../data/nvda.json";

export default () => {
  const a = ease(useProgress("jueves,", 1.6)), b = ease(useProgress("abre", 1.0));
  const W = 850, H = 360, L = 80, T = 30, B = 40;
  const thu = nv.thu as number[], mon = nv.mon as number[];
  const top = 144, bottom = 137;
  const X0 = (i: number) => L + (i / (thu.length - 1)) * 500;
  const X1 = (i: number) => L + 540 + (i / Math.max(1, mon.length - 1)) * 120;
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const path = (arr: number[], X: (i: number) => number, upto: number) => {
    const last = Math.floor(upto), f = upto - last, pts: string[] = [];
    for (let i = 0; i <= last && i < arr.length; i++) pts.push(`${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)}`);
    if (last < arr.length - 1) pts.push(`${(X(last) + (X(last + 1) - X(last)) * f).toFixed(1)},${Y(arr[last] + (arr[last + 1] - arr[last]) * f).toFixed(1)}`);
    return pts.join(" ");
  };
  const yB = Y(141.9);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  const lastMon = mon[mon.length - 1];
  return (
    <Frame day={11} purse={{ worth: "2.179 €", note: "+8,9 %", tone: "g" }} mood={b > 0.5 ? "doubt" : "flat"} title={<>La ley de <span className="y">los chips</span></>} src="Nvidia, 5 min., jueves 24 y lunes 28, 15:47. Yahoo Finance; CNBC; Stock Analysis.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[143, 141, 139].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - 30} y1={Y(v)} y2={Y(v)} stroke="rgba(255,246,229,0.1)" strokeWidth="2" />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" {...mono} fontSize="19" fill="#b9b4dc">{v} $</text>
          </g>
        ))}
        <line x1={L + 520} x2={L + 520} y1={T - 10} y2={H - B + 6} stroke="rgba(255,246,229,0.16)" strokeWidth="2" strokeDasharray="4 6" />
        <text x={L + 6} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">JUEVES 24</text>
        <text x={X1(0) - 2} y={H - 12} {...mono} fontSize="17" fill="#b9b4dc">HOY</text>
        <line x1={L} x2={W - 30} y1={yB} y2={yB} stroke={AMBER} strokeWidth="2.5" strokeDasharray="8 7" opacity={0.9 * a} />
        <text x={L + 10} y={yB + 28} textAnchor="start" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" fill={AMBER} opacity={a}>Compra 141,90 $</text>
        {a > 0 && <polyline points={path(thu, X0, a * (thu.length - 1))} fill="none" stroke={SKY} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />}
        {b > 0 && <polyline points={path(mon, X1, b * (mon.length - 1))} fill="none" stroke={DOWN} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {b >= 1 && <><circle cx={X1(mon.length - 1)} cy={Y(lastMon)} r="8" fill={DOWN} stroke="#0f0d26" strokeWidth="3" />
          <text x={X1(mon.length - 1)} y={Y(lastMon) + 34} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="20" fill={DOWN}>138,26</text>
          <text x={X1(0) - 10} y={Y(mon[0]) - 18} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="21" fill={DOWN}>−1,7 %</text></>}
      </svg>
      <In say="firmaría" tilt={-3} className="tag" style={{ left: 100, top: 192, fontSize: 17, background: "#2fd08a", color: "#15132b" }}>Jueves: «la firmaré»</In>
      <In say="no." tilt={3} className="tag" style={{ left: 110, top: 236, fontSize: 17, background: "#ff5a4d", color: "#15132b" }}>Domingo: «no la firmo»</In>
      <In say="enero." tilt={-2} className="tag" style={{ left: 100, top: 280, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Ley igual, el 1 de enero</In>
      <In say="cuenta." tilt={3} className="tag amber" style={{ left: 440, top: 18, fontSize: 17, zIndex: 3 }}>Cuñado: «Es Trump, no cuenta»</In>
    </Frame>
  );
};
