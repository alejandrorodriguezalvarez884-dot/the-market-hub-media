// What Nico does not know yet: his average price. Two buys of Nvidia (state.json): 8.593 at 125.73 $ (1,080.40 $) and 0.8748 at
// 122.93 $ (107.54 $): 9.4678 shares for 1,187.94 $, 125.47 $ each. At 15:45 in Madrid on Wed 16 Dec 2026, 122.48 $ (Yahoo
// Finance, data/series.js): -2.4 % against that average.
import React from "react";
import { useProgress } from "@mh/kit";
import { DOWN, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const one = ease(useProgress("pagó", 0.7)), two = ease(useProgress("ayer", 0.7)), avg = ease(useProgress("medio", 0.9));
  const base = 300, full = 230;
  const blk = (x: number, w: number, p: number, color: string, label: string, sub: string) => (
    <g opacity={p}>
      <rect x={x} y={base - 150 * p} width={w} height={150 * p} rx="12" fill={color} />
      <text x={x + w / 2} y={base + 30} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">{label}</text>
      <text x={x + w / 2} y={base - 150 * p + 40} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={w > 100 ? 30 : 15} fill="#15132b">{sub}</text>
    </g>
  );
  return (
    <Frame day={4} purse={{ worth: "1.297 €", note: "−0,3 %", tone: "r" }} mood={avg > 0.5 ? "doubt" : "think"} title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Sus dos compras de Nvidia; precio a las 15:45 del miércoles 16: Yahoo Finance.">
      <svg viewBox="0 0 480 360" width="480" height="360" style={{ position: "absolute", left: 0, top: 0 }}>
        <text x="10" y="24" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="18" fill="#b9b4dc">ACCIONES DE NVIDIA</text>
        <line x1="0" x2="470" y1={base} y2={base} stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
        {blk(10, (8.593 / 9.4678) * 400, one, SKY, "8,59 ACCIONES", "125,73 $")}
        {blk(10 + (8.593 / 9.4678) * 400 + 8, (0.8748 / 9.4678) * 400 + 30, two, "#7ee0a8", "0,87", "122,93 $")}
      </svg>
      <In say="medio" how="rise" className="card" style={{ left: 500, top: 0, width: 350, padding: "14px 22px" }}>
        <span className="lab">Precio medio</span>
        <span className="num" style={{ fontSize: 62, marginTop: 4 }}>125,47 $</span>
        <span className="lab" style={{ marginTop: 6 }}>Nvidia, ahora</span>
        <span className="num sm" style={{ fontSize: 44, marginTop: 4 }}>122,48 $</span>
      </In>
      <In say="pequeña," tilt={4} className="tag amber" style={{ left: 520, top: 236, fontSize: 18 }}>Pesa lo que compras</In>
      <In say="resta" tilt={-3} className="tag" style={{ left: 540, top: 294, fontSize: 26, background: DOWN, color: "#15132b" }}>−2,4 %</In>
    </Frame>
  );
};
