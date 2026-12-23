// How his savings are doing, at 15:47 in Madrid on Wed 23 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0671): Nvidia 135.96 $,
// +0.8 % over Tuesday's close (134.93, Yahoo Finance), +8.1 % over his average price (125.75 $ for 11.1495 shares); Oracle 118.32 $,
// +0.2 % over Tuesday's last 5-minute bar (118.04), +16.7 % since the buy (101.38); Anthropic 146.01 $, +5.9 % over Tuesday's close
// (137.85), -0.2 % over his average price (146.25 $ for 2.1972 shares: 1.4614 at 146.59 and 0.7358 at 145.56). 1,420.57 + 117.72 +
// 300.64 euros and today's 100 in cash: 1,938.93 euros against 1,800 put in (+7.7 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d1402f", N = "#6b668f";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">1.939 €</span></>} src="Miércoles 23 de diciembre, 15:47 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 135,96 $</span>
      {row("▲ +8,1 %", "SOBRE SU MEDIA", G, 26)}
      {row("▲ +0,8 %", "HOY", G, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 118,32 $</span>
      {row("▲ +16,7 %", "DESDE LA COMPRA", G, 24)}
      {row("▲ +0,2 %", "HOY", G, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 146,01 $</span>
      {row("· −0,2 %", "SOBRE SU MEDIA, 146,25", N, 24)}
      {row("▲ +5,9 %", "HOY", G, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>1.939 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.800 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 500, top: 270, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
