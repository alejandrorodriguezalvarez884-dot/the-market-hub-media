// How his savings are doing, at 15:45 in Madrid on Thu 17 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0693): Nvidia 133.75 $,
// +8.5 % over Wednesday's close (123.28); a report that Anthropic is in talks to buy about 17 bn $ of Nvidia chips (Unusual Whales,
// citing Yahoo Finance) and Commerce Secretary Lutnick before the Senate Banking Committee over Nvidia chips reaching China (Yahoo
// Finance live; Investing.com). Oracle 118.44 $, +16.8 % since the buy (101.38). 10.3375 NVDA = 1,293 euros, 1.0617 ORCL = 118 euros,
// 100 euros in cash: 1,511 euros against 1,400 put in (+7.9 %).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "block", fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
export default () => (
  <Frame day={5} purse={{ worth: "1.511 €", note: "+7,9 %", tone: "g" }} mood="wow" title={<>Sus ahorros: <span className="y">1.511 €</span></>} src="Jueves 17 de diciembre, 15:45 de España. Yahoo Finance; Unusual Whales; Investing.">
    <In say="Nvidia" how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={40} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>133,75 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#16915a" }}>▲ +8,5 %<small style={lab}>HOY</small></span>
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 186, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="oracle" size={40} /> &nbsp;Oracle · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>118,44 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#16915a" }}>▲ +16,8 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="Anthropic" tilt={-3} className="tag" style={{ left: 440, top: 0, fontSize: 18, background: "#fff6e5", color: "#15132b" }}>Noticia: Anthropic negocia</In>
    <In say="Anthropic" tilt={-3} className="tag" style={{ left: 460, top: 40, fontSize: 18, background: "#fff6e5", color: "#15132b" }}>chips por ~17.000 M $</In>
    <In say="Senado" tilt={2} className="tag amber" style={{ left: 450, top: 96, fontSize: 17 }}>Senado: chips y China</In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 440, top: 150, width: 410, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>1.511 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.400 €</span>
    </In>
  </Frame>
);
