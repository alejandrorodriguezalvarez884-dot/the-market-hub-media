// How his savings are doing, at 15:47 in Madrid on Tue 29 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0677): Nvidia 141.34 $,
// -0.4 % on Monday's close (141.85), +10.5 % over his average price (127.95 $ for 13.4641 shares); Oracle 117.18 $, -0.5 % on Monday's
// close (117.71), +15.6 % since the buy (101.38); Anthropic 156.74 $, +1.7 % on Monday's close (154.16), +7.2 % over his average price
// (146.25 $ for 2.1972 shares). 1,782.35 + 116.52 + 322.55 euros and today's 100 in cash: 2,321.42 euros against 2,100 put in (+10.5 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d2382c";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={12} purse={{ worth: "2.321 €", note: "+10,5 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">2.321 €</span></>} src="Martes 29 de diciembre, 15:47 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 141,34 $</span>
      {row("▲ +10,5 %", "SOBRE SU MEDIA", G, 26)}
      {row("▼ −0,4 %", "HOY", R, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 117,18 $</span>
      {row("▲ +15,6 %", "DESDE LA COMPRA", G, 24)}
      {row("▼ −0,5 %", "HOY", R, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 156,74 $</span>
      {row("▲ +7,2 %", "SOBRE SU MEDIA", G, 24)}
      {row("▲ +1,7 %", "HOY", G, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>2.321 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>2.100 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 520, top: 270, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
