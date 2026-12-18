// How his savings are doing, at 15:45 in Madrid on Fri 18 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0680): Nvidia 135.79 $,
// -1.4 % over Thursday's close (137.77) and +8.0 % over his average price (125.75 $ for 11.1495 shares, state.json); Micron's outlook
// weighs on the AI trade (Yahoo Finance live, 18 Dec). Oracle 120.32 $, +18.7 % since the buy (101.38). 11.1495 NVDA = 1,418 euros,
// 1.0617 ORCL = 120 euros, 100 euros in cash: 1,637 euros against 1,500 put in (+9.1 %).
import React from "react";
import { DOWN, Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
export default () => (
  <Frame day={6} purse={{ worth: "1.637 €", note: "+9,1 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">1.637 €</span></>} src="Viernes 18 de diciembre, 15:45 de España. Yahoo Finance; CNBC.">
    <In say="Nvidia" how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={40} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>135,79 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 26, color: "#16915a" }}>▲ +8,0 %<small style={lab}>SOBRE SU MEDIA</small></span>
      <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: 22, color: "#d1402f" }}>▼ −1,4 %<small style={lab}>HOY</small></span>
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 216, width: 410, padding: "10px 22px" }}>
      <span className="lab"><Logo name="oracle" size={36} /> &nbsp;Oracle · 120,32 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 26, color: "#16915a" }}>▲ +18,7 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="arrastra" tilt={-3} className="tag" style={{ left: 440, top: 0, fontSize: 18, background: DOWN, color: "#15132b" }}>Micron arrastra a los chips</In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 440, top: 60, width: 410, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>1.637 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.500 €</span>
    </In>
    <In say="esperando." tilt={3} className="tag amber" style={{ left: 480, top: 290, fontSize: 20 }}>+100 € sin invertir</In>
  </Frame>
);
