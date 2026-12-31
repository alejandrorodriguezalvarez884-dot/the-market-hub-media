// How his savings are doing, at 15:46 in Madrid on Thu 31 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0574): Nvidia 135.65 $,
// -0.7 % on Wednesday's close (136.67), +5.4 % over his average price (128.74 $ for 14.2119 shares); Oracle 111.90 $, -1.3 % on
// Wednesday's close (113.42), +10.4 % since the buy (101.38); Anthropic 147.04 $, -4.1 % on Wednesday's close (153.37), +0.5 % over his
// average price (146.25 $ for 2.1972 shares). 1,823.2 + 112.4 + 305.5 euros and 200 in cash (yesterday's 100, not spent after the
// tie, and today's): 2,441.1 euros against 2,300 put in (+6.1 %). Oil: Brent +5.46 % at 9:02 New York time, per AFP on fears of new
// US attacks on Iran (Stock Titan, 31 Dec); per the New York Times, the administration weighs new strikes (Yahoo Finance, 31 Dec).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const lab = { display: "inline-block", marginLeft: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#6b668f" } as const;
const G = "#16915a", R = "#d2382c";
const row = (pct: string, what: string, color: string, size = 24) => (
  <span style={{ display: "block", marginTop: 2, fontWeight: 900, fontSize: size, color }}>{pct}<small style={lab}>{what}</small></span>
);
export default () => (
  <Frame day={14} purse={{ worth: "2.441 €", note: "+6,1 %", tone: "g" }} mood="flat" title={<>Sus ahorros: <span className="y">2.441 €</span></>} src="Jueves 31 de diciembre, 15:46 de España. Yahoo Finance; AFP en Stock Titan.">
    <In say="Nvidia," how="rise" className="card" style={{ left: 0, top: 0, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Nvidia · 135,65 $</span>
      {row("▲ +5,4 %", "SOBRE SU MEDIA", G, 26)}
      {row("▼ −0,7 %", "HOY", R, 20)}
    </In>
    <In say="Oracle," how="rise" className="card" style={{ left: 0, top: 120, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="oracle" size={34} /> &nbsp;Oracle · 111,90 $</span>
      {row("▲ +10,4 %", "DESDE LA COMPRA", G, 24)}
      {row("▼ −1,3 %", "HOY", R, 20)}
    </In>
    <In say="Anthropic," how="rise" className="card" style={{ left: 0, top: 240, width: 430, padding: "6px 20px" }}>
      <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Anthropic · 147,04 $</span>
      {row("▲ +0,5 %", "SOBRE SU MEDIA", G, 24)}
      {row("▼ −4,1 %", "HOY", R, 20)}
    </In>
    <In say="ahorros:" how="rise" className="card dark" style={{ left: 450, top: 0, width: 400, padding: "10px 22px" }}>
      <span className="lab">Valen</span><span className="num sm" style={{ fontSize: 50 }}>2.441 €</span>
      <span className="lab" style={{ marginTop: 2 }}>Ha puesto</span><span className="num sm" style={{ fontSize: 34, opacity: 0.8 }}>2.300 €</span>
    </In>
    <In say="petróleo" tilt={-3} className="tag" style={{ left: 470, top: 212, fontSize: 19, background: "#ff5a4d", color: "#15132b" }}>Petróleo Brent +5,5 % · Irán</In>
    <In say="trescientos." tilt={3} className="tag amber" style={{ left: 520, top: 286, fontSize: 22 }}>200 € sin invertir</In>
  </Frame>
);
