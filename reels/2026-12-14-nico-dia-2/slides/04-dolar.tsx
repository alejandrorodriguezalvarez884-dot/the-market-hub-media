// What Nico does not know yet: buying Nvidia he also bought dollars. The euro was worth 1.0804 dollars at 15:30 in Madrid on
// Fri 11 Dec 2026 and 1.0754 at 15:46 on Mon 14 Dec, the lowest of its one-year series (Yahoo Finance, EURUSD=X, data/series.js).
// 8.593 Nvidia shares: +2.7 % in dollars (125.73 to 129.16), +3.2 % in euros (1,000 to 1,032 euros).
import React from "react";
import { useProgress } from "@mh/kit";
import { Frame, In, UP, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const one = ease(useProgress("dólares.", 0.7));
  const two = ease(useProgress("tres", 0.7));
  const H = 250, base = 300;
  const bar = (x: number, h: number, color: string, label: string, value: string, p: number) => (
    <g>
      <rect x={x} y={base - h * p} width="120" height={h * p} rx="12" fill={color} />
      <text x={x + 60} y={base - h * p - 14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="38" fill="#fff6e5" opacity={p}>{value}</text>
      <text x={x + 60} y={base + 34} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{label}</text>
    </g>
  );
  return (
    <Frame day={2} purse={{ worth: "1.132 €", note: "+2,9 %", tone: "g" }} mood={two > 0.5 ? "wow" : "think"} title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Euro/dólar y Nvidia: vie. 11, 15:30, y lun. 14, 15:46. Yahoo Finance.">
      <In say="euro" how="rise" className="card" style={{ left: 0, top: 0, width: 420, padding: "14px 22px" }}>
        <span className="lab">1 euro vale</span>
        <span className="num sm" style={{ fontSize: 40, opacity: 0.45, textDecoration: "line-through", marginTop: 6 }}>1,0804 $</span>
        <span className="lab">Viernes</span>
        <span className="num" style={{ fontSize: 66, marginTop: 6 }}>1,0754 $</span>
        <span className="lab">Hoy</span>
      </In>
      <In say="bajo" tilt={-4} className="tag amber" style={{ left: 200, top: 200, fontSize: 20 }}>Mínimo en un año</In>
      <svg viewBox="0 0 400 360" width="400" height="360" style={{ position: "absolute", left: 450, top: 0 }}>
        <line x1="0" x2="400" y1={base} y2={base} stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
        {bar(40, H * (2.7 / 3.2) * 0.8, "#fff6e5", "EN DÓLARES", "+2,7 %", one)}
        {bar(230, H * 0.8, UP, "EN EUROS", "+3,2 %", two)}
      </svg>
      <In say="revés." tilt={3} className="tag" style={{ left: 10, top: 278, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>Si el euro sube: al revés</In>
    </Frame>
  );
};
