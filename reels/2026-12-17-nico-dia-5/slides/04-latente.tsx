// What Nico does not know yet: an unrealised gain. His 10.3375 NVDA (state.json) were worth 1,184 euros at Wednesday's close
// (123.28 $, EURUSD 1.0760) and 1,293 euros at 15:45 in Madrid on Thu 17 Dec 2026 (133.75 $, EURUSD 1.0693): 109 euros more without
// selling anything (Yahoo Finance, data/series.js). Tuesday it closed at 119.22, -3.6 % on the day.
import React from "react";
import { useProgress } from "@mh/kit";
import { DOWN, Frame, In, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const one = ease(useProgress("ayer,", 0.8)), two = ease(useProgress("Ahora,", 0.9));
  const base = 300;
  const bar = (x: number, h: number, p: number, color: string, label: string, sub: string) => (
    <g opacity={p}>
      <rect x={x} y={base - h * p} width={150} height={h * p} rx="12" fill={color} />
      <text x={x + 75} y={base + 30} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">{label}</text>
      <text x={x + 75} y={base - h * p - 14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="32" fill="#fff6e5">{sub}</text>
    </g>
  );
  return (
    <Frame day={5} purse={{ worth: "1.511 €", note: "+7,9 %", tone: "g" }} mood={two > 0.5 ? "think" : "flat"} title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Sus 10,34 acciones de Nvidia, en euros. Yahoo Finance.">
      <svg viewBox="0 0 440 360" width="440" height="360" style={{ position: "absolute", left: 0, top: 0 }}>
        <text x="10" y="24" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">SU NVIDIA, EN EUROS</text>
        <line x1="0" x2="420" y1={base} y2={base} stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
        {bar(20, 200, one, SKY, "CIERRE MIÉ", "1.184 €")}
        {bar(230, 219 * 1.0, two, UP, "HOY 15:45", "1.293 €")}
      </svg>
      <In say="cobrar," how="rise" className="card" style={{ left: 470, top: 0, width: 380, padding: "14px 22px" }}>
        <span className="lab">Ganancia sin cobrar</span>
        <span className="num" style={{ fontSize: 62, marginTop: 4 }}>+109 €</span>
        <span className="lab" style={{ marginTop: 6 }}>Vendido</span>
        <span className="num sm" style={{ fontSize: 44, marginTop: 4 }}>0 €</span>
      </In>
      <In say="minutos." tilt={4} className="tag amber" style={{ left: 490, top: 236, fontSize: 18 }}>Cambia cada 5 minutos</In>
      <In say="revés." tilt={-3} className="tag" style={{ left: 510, top: 294, fontSize: 20, background: DOWN, color: "#15132b" }}>Martes · −3,6 %</In>
    </Frame>
  );
};
