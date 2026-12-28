// How his savings are doing, at 15:47 in Madrid on Mon 28 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0675): Nvidia 138.26 $,
// -2.5 % on Thursday's close (141.83), +8.6 % over his average price (127.26 $ for 12.6981 shares); Oracle 116.38 $, -3.0 % on
// Thursday's close (120.04), +14.8 % since the buy (101.38); Anthropic 154.72 $, -1.5 % on Thursday's close (157.05), +5.8 % over his
// average price (146.25 $ for 2.1972 shares). 1,644.63 + 115.75 + 318.46 euros and today's 100 in cash: 2,178.83 euros against
// 2,000 put in (+8.9 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d2382c";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={11} purse={{ worth: "2.179 €", note: "+8,9 %", tone: "g" }} mood="doubt" title={<>Sus ahorros: <span className="y">2.179 €</span></>} src="Lunes 28 de diciembre, 15:47 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 138,26 $</span>
      {row("▲ +8,6 %", "SOBRE SU MEDIA", G, 26)}
      {row("▼ −2,5 %", "HOY", R, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 116,38 $</span>
      {row("▲ +14,8 %", "DESDE LA COMPRA", G, 24)}
      {row("▼ −3,0 %", "HOY", R, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 154,72 $</span>
      {row("▲ +5,8 %", "SOBRE SU MEDIA", G, 24)}
      {row("▼ −1,5 %", "HOY", R, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>2.179 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>2.000 €</span>
    </In>
    <In say="tres." tilt={-3} className="tag" style={{ left: 480, top: 232, fontSize: 20, background: "#ff5a4d", color: "#15132b" }}>Hoy bajan las tres</In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 520, top: 296, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
