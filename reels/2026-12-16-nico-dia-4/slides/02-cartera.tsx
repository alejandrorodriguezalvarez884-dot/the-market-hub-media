// How his savings are doing, at 15:45 in Madrid on Wed 16 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0701): Nvidia 122.48 $,
// +2.7 % over Tuesday's close (119.22); Trump on Tue 15 Dec: "I don't bet on the wrong horse" (TipRanks, BigGo). Oracle 113.86 $,
// +12.3 % since the buy (101.38). 9.4678 NVDA = 1,084 euros, 1.0617 ORCL = 113 euros, 100 euros in cash: 1,297 euros against
// 1,300 put in (-0.3 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "block", fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
export default () => (
  <Frame day={4} purse={{ worth: "1.297 €", note: "−0,3 %", tone: "r" }} mood="happy" title={<>Sus ahorros: <span className="y">1.297 €</span></>} src="Miércoles 16 de diciembre, 15:45 de España. Yahoo Finance; TipRanks; BigGo.">
    <In say="rebota:" how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={40} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>122,48 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#16915a" }}>▲ +2,7 %<small style={lab}>HOY</small></span>
    </In>
    <In say="Oracle" how="rise" className="card" style={{ left: 0, top: 186, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="oracle" size={40} /> &nbsp;Oracle · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>113,86 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#16915a" }}>▲ +12,3 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="equivocado." tilt={-3} className="tag" style={{ left: 440, top: 236, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Trump: «no apuesto al caballo</In>
    <In say="equivocado." tilt={-3} className="tag" style={{ left: 470, top: 276, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>equivocado»</In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 440, top: 0, width: 410, padding: "14px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 58 }}>1.297 €</span>
      <span className="lab" style={{ marginTop: 8 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 40, opacity: 0.8 }}>1.300 €</span>
    </In>
    <In say="puestos." tilt={3} className="tag amber" style={{ left: 600, top: 322, fontSize: 19 }}>100 € esperando</In>
  </Frame>
);
