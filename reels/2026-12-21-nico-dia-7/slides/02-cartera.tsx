// How his savings are doing, at 15:45 in Madrid on Mon 21 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0714): Nvidia 142.26 $,
// +0.7 % over Friday's close (141.22) and +13.1 % over his average price (125.75 $ for 11.1495 shares, state.json); Oracle 122.69 $,
// +1.9 % over Friday's close (120.46), +21.0 % since the buy (101.38). 11.1495 NVDA = 1,480 euros, 1.0617 ORCL = 122 euros, 200 euros
// in cash (Friday's 100, not spent after the tie, and today's): 1,802 euros against 1,600 put in (+12.6 %). The Senate passed the chip
// export bills unanimously; they go to the House (CNBC, 21 Dec).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
export default () => (
  <Frame day={7} purse={{ worth: "1.802 €", note: "+12,6 %", tone: "g" }} mood="happy" title={<>Sus ahorros: <span className="y">1.802 €</span></>} src="Lunes 21 de diciembre, 15:45 de España. Yahoo Finance; CNBC.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={40} /> &nbsp;Nvidia · ahora</span>
      <span className="num" style={{ marginTop: 4, fontSize: 56 }}>142,26 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 26, color: "#16915a" }}>▲ +13,1 %<small style={lab}>SOBRE SU MEDIA</small></span>
      <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: 22, color: "#16915a" }}>▲ +0,7 %<small style={lab}>HOY</small></span>
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 216, width: 410, padding: "10px 22px" }}>
      <span className="lab"><Logo name="oracle" size={36} /> &nbsp;Oracle · 122,69 $</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 26, color: "#16915a" }}>▲ +21,0 %<small style={lab}>DESDE LA COMPRA</small></span>
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 440, top: 0, width: 410, padding: "12px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 54 }}>1.802 €</span>
      <span className="lab" style={{ marginTop: 4 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 36, opacity: 0.8 }}>1.600 €</span>
    </In>
    <In say="Senado" tilt={-3} className="tag" style={{ left: 446, top: 236, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>Senado: freno a chips para China</In>
    <In say="esperando:" tilt={3} className="tag amber" style={{ left: 490, top: 296, fontSize: 20 }}>200 € sin invertir</In>
  </Frame>
);
