// What Nico does not know yet: guidance. Micron's fiscal first-quarter revenue, 63.61 bn $, against 62.12 bn expected (LSEG, via
// CNBC, 18 Dec 2026); its outlook for the second quarter, about 68 bn $ (CNBC), above the consensus but under the more than 70 bn
// some analysts hoped for (Yahoo Finance live, 18 Dec). On day 3 Nico learned with Oracle that results are compared with what was
// expected (state.json, learned).
import React from "react";
import { DOWN, Frame, In } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
const row = { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 6 } as const;
export default () => (
  <Frame day={6} purse={{ worth: "1.637 €", note: "+9,1 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Micron, primer trimestre fiscal. CNBC (LSEG); Yahoo Finance.">
    <In say="Oracle" tilt={-4} className="tag" style={{ left: 0, top: 0, fontSize: 18, background: "#fff6e5", color: "#15132b" }}>Día 3: «superar lo esperado = subir»</In>
    <In say="vendido" how="rise" className="card" style={{ left: 0, top: 56, width: 405, padding: "12px 20px" }}>
      <span style={head}>ESTE TRIMESTRE · VENTAS</span>
      <div style={row}><span className="lab">Micron</span><span className="num sm" style={{ fontSize: 40, color: "#16915a" }}>63.610 M $</span></div>
      <div style={row}><span className="lab">Esperado</span><span className="num sm" style={{ fontSize: 30, opacity: 0.75 }}>62.120 M $</span></div>
      <span style={{ display: "block", marginTop: 8, fontWeight: 900, fontSize: 22, color: "#16915a" }}>▲ Más de lo esperado</span>
    </In>
    <In say="prevé" how="rise" className="card dark" style={{ left: 445, top: 56, width: 405, padding: "12px 20px" }}>
      <span style={{ ...head, color: "#b9b4dc" }}>EL QUE VIENE · PREVISIÓN</span>
      <div style={row}><span className="lab">Micron</span><span className="num sm" style={{ fontSize: 40 }}>~68.000 M $</span></div>
      <In say="setenta" style={{ position: "relative" }}>
        <div style={row}><span className="lab">Algunos esperaban</span><span className="num sm" style={{ fontSize: 30, color: DOWN }}>+70.000 M $</span></div>
      </In>
    </In>
    <In say="delante." tilt={2} className="tag amber" style={{ left: 250, top: 300, fontSize: 24 }}>La bolsa mira hacia delante</In>
  </Frame>
);
