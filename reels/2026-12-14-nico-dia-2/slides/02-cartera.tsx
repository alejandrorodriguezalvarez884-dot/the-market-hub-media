// How his savings are doing, at 15:46 in Madrid on Mon 14 Dec 2026 (Yahoo Finance, data/series.js): Nvidia 129.16 $, +2.7 % since
// the buy (125.73) and +1.3 % from Friday's close (127.53); 8.593 shares at 1.0754 dollars a euro are 1,032 euros; with today's
// 100 euros in cash, 1,132 euros against 1,100 put in (+2.9 %). Friday's rebound of chip stocks after Thursday's fall: Gotrade.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={2} purse={{ worth: "1.132 €", note: "+2,9 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">1.132 €</span></>} src="Lunes 14 de diciembre, 15:46 de España. Yahoo Finance; Gotrade.">
    <In say="ciento" how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "14px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={44} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 8, fontSize: 70 }}>129,16 $</span>
      <span style={{ display: "flex", gap: 18, marginTop: 8, fontWeight: 900, fontSize: 30 }}>
        <span style={{ color: "#16915a" }}>▲ +2,7 %<small style={{ display: "block", fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" }}>DESDE LA COMPRA</small></span>
        <span style={{ color: "#16915a" }}>▲ +1,3 %<small style={{ display: "block", fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" }}>DESDE EL VIERNES</small></span>
      </span>
    </In>
    <In say="ahorros" how="rise" className="card dark" style={{ left: 440, top: 0, width: 410, padding: "14px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 58 }}>1.132 €</span>
      <span className="lab" style={{ marginTop: 8 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 40, opacity: 0.8 }}>1.100 €</span>
    </In>
    <In say="puestos" tilt={-3} className="tag amber" style={{ left: 450, top: 246, fontSize: 22 }}>100 € esperando</In>
    <In say="rebotaron" how="rise" className="card dark" style={{ left: 0, top: 236, width: 410, padding: "10px 20px" }}>
      <span style={{ fontWeight: 800, fontSize: 25, lineHeight: 1.15, display: "block" }}>Viernes: rebotan los chips tras la caída del jueves</span>
    </In>
  </Frame>
);
