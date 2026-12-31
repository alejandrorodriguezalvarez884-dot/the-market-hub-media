// What Nico does not know yet: oil reaches him though he holds none. Brent +5.46 % at 9:02 New York time (Stock Titan, 31 Dec); the
// reports raised the prospect of inflationary pressure into 2027 (Yahoo Finance live, 31 Dec); the Fed minutes published Wednesday
// show most officials expect more rate rises (Stock Titan) and more upside risk to inflation next year (Yahoo Finance); Governor
// Bowman said lower energy prices could change her view (Yahoo Finance). US 10-year yield 5.173 % at 15:31 in Madrid, 5.056 % at
// Wednesday's close (Yahoo Finance, ^TNX). His shares: down today (scene 2). The brother-in-law's message is the character's.
import React from "react";
import { AMBER, DOWN, Frame, In } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 15, color: "#6b668f", letterSpacing: "0.04em" } as const;
const step = (k: string, big: string, color: string) => (
  <><span style={head}>{k}</span><span style={{ display: "block", fontWeight: 900, fontSize: 34, lineHeight: 1.05, color, whiteSpace: "nowrap" }}>{big}</span></>
);
const arrow = (left: number, say: string) => (
  <In say={say} className="tag" style={{ left, top: 46, fontSize: 30, background: "transparent", color: "#fff6e5", boxShadow: "none", padding: 0 }}>→</In>
);
export default () => (
  <Frame day={14} purse={{ worth: "2.441 €", note: "+6,1 %", tone: "g" }} mood="doubt" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Brent +5,46 % (9:02 NY); actas de la Fed. Stock Titan, Yahoo Finance.">
    <In say="petróleo" how="rise" className="card" style={{ left: 0, top: 0, width: 186, padding: "8px 14px" }}>{step("PETRÓLEO", "+5,5 %", "#d2382c")}</In>
    {arrow(194, "inflación.")}
    <In say="inflación." how="rise" className="card" style={{ left: 222, top: 0, width: 186, padding: "8px 14px" }}>{step("INFLACIÓN", "¿Más?", "#15132b")}</In>
    {arrow(416, "actas")}
    <In say="actas" how="rise" className="card" style={{ left: 444, top: 0, width: 186, padding: "8px 14px" }}>{step("LA FED", "+ subidas", "#15132b")}</In>
    {arrow(638, "bono")}
    <In say="bono" how="rise" className="card dark" style={{ left: 666, top: 0, width: 184, padding: "8px 14px" }}>
      <span style={{ ...head, color: AMBER }}>BONO 10 AÑOS</span><span style={{ display: "block", fontWeight: 900, fontSize: 34, color: "#fff6e5" }}>5,17 %</span>
    </In>
    <In say="actas" tilt={-2} className="tag" style={{ left: 300, top: 116, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Actas: la mayoría espera más subidas</In>
    <In say="cuñado:" how="rise" className="card" style={{ left: 0, top: 186, width: 560, padding: "10px 20px" }}>
      <span style={head}>CUÑADO · 15:40</span>
      <span style={{ display: "block", fontWeight: 800, fontSize: 30, lineHeight: 1.12 }}>«Para 2027, petróleo»</span>
    </In>
    <In say="consejo." tilt={-4} className="tag" style={{ left: 330, top: 300, fontSize: 20, background: DOWN, color: "#15132b", zIndex: 3 }}>«No es un consejo»</In>
    <In say="cinco" tilt={3} className="tag amber" style={{ left: 600, top: 210, fontSize: 18 }}>Ayer: 5,06 %</In>
  </Frame>
);
