// How his savings are doing, at 15:45 in Madrid on Tue 15 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0754): Oracle 107.52 $,
// +6.1 % since the buy (101.38); Nvidia 123.00 $, -2.2 % since the buy (125.73), after Monday's -3.1 % (close 123.62; TradingKey:
// the senators' letter on its China export licences). 8.593 NVDA = 983 euros, 1.0617 ORCL = 106 euros, 100 euros in cash:
// 1,189 euros against 1,200 put in (-0.9 %). Oracle's results Monday night: CNBC.
import React from "react";
import { DOWN, Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "block", fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
export default () => (
  <Frame day={3} purse={{ worth: "1.189 €", note: "−0,9 %", tone: "r" }} mood="doubt" title={<>Sus ahorros: <span className="y">1.189 €</span></>} src="Martes 15 de diciembre, 15:45 de España. Yahoo Finance; CNBC; TradingKey.">
    <In say="siete," how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="oracle" size={40} /> &nbsp;Oracle · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>107,52 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#16915a" }}>▲ +6,1 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 186, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={40} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>123,00 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 28, color: "#c5362e" }}>▼ −2,2 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="senadores" tilt={-3} className="tag" style={{ left: 440, top: 300, fontSize: 18, background: DOWN, color: "#15132b" }}>Nvidia lunes −3,1 % · senadores</In>
    <In say="ahorros" how="rise" className="card dark" style={{ left: 440, top: 0, width: 410, padding: "14px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 58 }}>1.189 €</span>
      <span className="lab" style={{ marginTop: 8 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 40, opacity: 0.8 }}>1.200 €</span>
    </In>
    <In say="puestos." tilt={3} className="tag amber" style={{ left: 600, top: 236, fontSize: 21 }}>100 € esperando</In>
  </Frame>
);
