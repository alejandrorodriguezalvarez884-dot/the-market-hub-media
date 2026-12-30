// How his savings are doing, at 15:46 in Madrid on Wed 30 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0620): Nvidia 137.66 $,
// -1.7 % on Tuesday's close (140.11), +6.9 % over his average price (128.74 $ for 14.2119 shares), -3.6 % on Tuesday's buy at 142.87;
// Oracle 116.14 $, +0.8 % on Tuesday's close (115.26), +14.6 % since the buy (101.38); Anthropic 153.28 $, +2.0 % on Tuesday's close
// (150.34), +4.8 % over his average price (146.25 $ for 2.1972 shares). 1,842.2 + 116.1 + 317.1 euros and today's 100 in cash:
// 2,375.4 euros against 2,200 put in (+8.0 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d2382c";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={13} purse={{ worth: "2.375 €", note: "+8,0 %", tone: "g" }} mood="doubt" title={<>Sus ahorros: <span className="y">2.375 €</span></>} src="Miércoles 30 de diciembre, 15:46 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 137,66 $</span>
      {row("▲ +6,9 %", "SOBRE SU MEDIA", G, 26)}
      {row("▼ −3,6 %", "SOBRE LA COMPRA DE AYER", R, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 116,14 $</span>
      {row("▲ +14,6 %", "DESDE LA COMPRA", G, 24)}
      {row("▲ +0,8 %", "HOY", G, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 153,28 $</span>
      {row("▲ +4,8 %", "SOBRE SU MEDIA", G, 24)}
      {row("▲ +2,0 %", "HOY", G, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>2.375 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>2.200 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 520, top: 270, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
