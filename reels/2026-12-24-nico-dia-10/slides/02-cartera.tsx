// How his savings are doing, at 15:46 in Madrid on Thu 24 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0708): Nvidia 142.61 $,
// +1.3 % over Wednesday's close (140.81), +12.9 % over his average price (126.33 $ for 11.9433 shares); Oracle 120.14 $, +2.0 % over
// Wednesday's close (117.82), +18.5 % since the buy (101.38); Anthropic 157.67 $, +3.1 % over Wednesday's close (152.91), +7.8 % over
// his average price (146.25 $ for 2.1972 shares). 1,590.62 + 119.12 + 323.53 euros and today's 100 in cash: 2,133.26 euros against
// 1,900 put in (+12.3 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">2.133 €</span></>} src="Jueves 24 de diciembre, 15:46 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 142,61 $</span>
      {row("▲ +12,9 %", "SOBRE SU MEDIA", G, 26)}
      {row("▲ +1,3 %", "HOY", G, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 120,14 $</span>
      {row("▲ +18,5 %", "DESDE LA COMPRA", G, 24)}
      {row("▲ +2,0 %", "HOY", G, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 157,67 $</span>
      {row("▲ +7,8 %", "SOBRE SU MEDIA", G, 24)}
      {row("▲ +3,1 %", "HOY", G, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>2.133 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.900 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 500, top: 270, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
