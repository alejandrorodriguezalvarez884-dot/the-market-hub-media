// What Nico does not know yet: the market compares results with what was expected. Oracle's fiscal Q2 2027 (CNBC, 14 Dec 2026):
// net income 4.96 bn $ against 6.14 bn a year before; revenue 22.1 bn against 21.32 bn expected. The share +9.0 % over Monday's
// close at 15:45 in Madrid on Tue 15 Dec (Yahoo Finance, data/series.js).
import React from "react";
import { useProgress } from "@mh/kit";
import { Frame, In, UP, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const one = ease(useProgress("Esperaban", 0.7));
  const two = ease(useProgress("Fueron", 0.7));
  const base = 318, full = 205;
  const bar = (x: number, v: number, color: string, label: string, value: string, p: number) => (
    <g>
      <rect x={x} y={base - full * (v / 22.1) * p} width="130" height={full * (v / 22.1) * p} rx="12" fill={color} />
      <text x={x + 65} y={base - full * (v / 22.1) * p - 14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="34" fill="#fff6e5" opacity={p}>{value}</text>
      <text x={x + 65} y={base + 30} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">{label}</text>
    </g>
  );
  return (
    <Frame day={3} purse={{ worth: "1.189 €", note: "−0,9 %", tone: "r" }} mood={two > 0.5 ? "wow" : "think"} title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Oracle, 2.º trimestre fiscal 2027: CNBC. Precio a las 15:45: Yahoo Finance.">
      <In say="menos" how="rise" className="card" style={{ left: 0, top: 0, width: 400, padding: "14px 22px" }}>
        <span className="lab">Beneficio, hace un año</span>
        <span className="num sm" style={{ fontSize: 44, opacity: 0.5, marginTop: 4 }}>6.140 M$</span>
        <span className="lab" style={{ marginTop: 6 }}>Beneficio, ahora</span>
        <span className="num" style={{ fontSize: 58, marginTop: 4, color: "#c5362e" }}>4.960 M$</span>
      </In>
      <In say="sube." tilt={-4} className="tag" style={{ left: 40, top: 230, fontSize: 24, background: UP, color: "#15132b" }}>Y la acción: +9,0 %</In>
      <In say="esperaba." tilt={3} className="tag amber" style={{ left: 10, top: 298, fontSize: 19 }}>Compara con lo esperado</In>
      <svg viewBox="0 0 420 360" width="420" height="360" style={{ position: "absolute", left: 430, top: 0 }}>
        <text x="210" y="22" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="19" fill="#b9b4dc">VENTAS, EN MILLONES DE $</text>
        <line x1="0" x2="420" y1={base} y2={base} stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
        {bar(50, 21.32, "#fff6e5", "ESPERADAS", "21.320", one)}
        {bar(240, 22.1, UP, "REALES", "22.100", two)}
      </svg>
    </Frame>
  );
};
