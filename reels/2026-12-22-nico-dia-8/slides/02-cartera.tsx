// How his savings are doing, at 15:45 in Madrid on Tue 22 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0711): Nvidia 135.47 $,
// -4.2 % over Monday's close (141.44), +7.7 % over his average price (125.75 $ for 11.1495 shares); Oracle 116.99 $, -3.3 % over
// Monday's close (120.98), +15.4 % since the buy (101.38); Anthropic 141.26 $, -4.9 % over Monday's close (148.50), -3.6 % since the
// buy (146.59, 1.4614 shares). 1,410 + 116 + 193 euros and today's 100 in cash: 1,819 euros against 1,700 put in (+7.0 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d1402f";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={8} purse={{ worth: "1.819 €", note: "+7,0 %", tone: "g" }} mood="doubt" title={<>Sus ahorros: <span className="y">1.819 €</span></>} src="Martes 22 de diciembre, 15:45 de España. Yahoo Finance.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 135,47 $</span>
      {row("▲ +7,7 %", "SOBRE SU MEDIA", G, 26)}
      {row("▼ −4,2 %", "HOY", R, 22)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 116,99 $</span>
      {row("▲ +15,4 %", "DESDE LA COMPRA", G, 24)}
      {row("▼ −3,3 %", "HOY", R, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 141,26 $</span>
      {row("▼ −3,6 %", "DESDE LA COMPRA", R, 24)}
      {row("▼ −4,9 %", "HOY", R, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>1.819 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.700 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 500, top: 270, fontSize: 22 }}>100 € sin invertir</In>
  </Frame>
);
