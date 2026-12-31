// 2026 in one chart: daily closes from 31 Dec 2025 to today at 15:46 in Madrid (Yahoo Finance, data/year.json, made of data/series.js:
// every fifth session and the last), in % from the close of 31 Dec 2025. S&P 500 +6.4 % (low -7.3 %, high +14.2 %), Nvidia -27.3 %
// (its high +28.3 %), Oracle -42.6 % (low -51.4 %). Nico's line in the series (day 1): he heard the market fell a lot.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";
import yr from "../data/year.json";

export default () => {
  const pS = ease(useProgress("S&P", 1.6)), pN = ease(useProgress("Nvidia,", 1.4)), pO = ease(useProgress("Oracle,", 1.4));
  const W = 850, H = 360, L = 78, R = 176, T = 22, B = 44;
  const top = 32, bottom = -56;
  const X = (i: number, n: number) => L + (i / (n - 1)) * (W - L - R);
  const Y = (v: number) => T + ((top - v) / (top - bottom)) * (H - T - B);
  const mono = { fontFamily: "JetBrains Mono, monospace", fontWeight: 700 } as const;
  const line = (arr: number[], p: number, color: string, name: string, label: string) => {
    if (p <= 0) return null;
    const n = arr.length, upto = p * (n - 1), last = Math.floor(upto), f = upto - last;
    const pts = arr.slice(0, last + 1).map((v, i) => `${X(i, n).toFixed(1)},${Y(v).toFixed(1)}`);
    const hv = last < n - 1 ? arr[last] + (arr[last + 1] - arr[last]) * f : arr[n - 1];
    pts.push(`${X(upto, n).toFixed(1)},${Y(hv).toFixed(1)}`);
    return (
      <g>
        <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={X(upto, n)} cy={Y(hv)} r="8" fill={color} stroke="#0f0d26" strokeWidth="3" />
        {p >= 1 && <text x={X(n - 1, n) + 16} y={Y(hv) + 8} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="20" fill={color}>{name} <tspan fill="#fff6e5" fontWeight="900">{label}</tspan></text>}
      </g>
    );
  };
  return (
    <Frame day={14} purse={{ worth: "2.441 €", note: "+6,1 %", tone: "g" }} mood="wow" title={<>2026: <span className="y">¿qué cayó?</span></>} src="Cierres diarios, 31-12-2025 a hoy 15:46. Yahoo Finance.">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={W} height={H} rx="24" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
        {[20, 0, -20, -40].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R + 6} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.5)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
            <text x={L - 10} y={Y(v) + 7} textAnchor="end" {...mono} fontSize="18" fill="#b9b4dc">{v > 0 ? `+${v}` : v} %</text>
          </g>
        ))}
        <text x={L} y={H - 14} {...mono} fontSize="17" fill="#b9b4dc">ENE 2026</text>
        <text x={W - R} y={H - 14} textAnchor="end" {...mono} fontSize="17" fill="#b9b4dc">HOY</text>
        {line(yr.GSPC as number[], pS, SKY, "S&P 500", "+6,4 %")}
        {line(yr.NVDA as number[], pN, AMBER, "Nvidia", "−27,3 %")}
        {line(yr.ORCL as number[], pO, DOWN, "Oracle", "−42,6 %")}
      </svg>
      <In say="mucho." tilt={-3} className="tag" style={{ left: 96, top: 8, fontSize: 16, background: "#fff6e5", color: "#15132b" }}>Nico, día 1: «la bolsa ha caído mucho»</In>
    </Frame>
  );
};
