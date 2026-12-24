// Operation 10: where today's 100 euros go, at the open of Thu 24 Dec 2026. Figures at 15:46 in Madrid (Yahoo Finance,
// data/series.js; EURUSD 1.0708): Nvidia 142.61 $ (+1.3 % over Wednesday's close 140.81; +12.9 % over his average 126.33); Anthropic
// 157.67 $ (+3.1 % over 152.91); Oracle 120.14 $ (+2.0 % over 117.82; +18.5 % since his buy at 101.38); D: sell all NVDA, ORCL and
// ANT at today's open; everything, today's 100 included, stays in cash (2,133 euros at 15:46). NYSE: Thursday 24 Dec closes at 13:00
// New York (19:00 in Madrid), Friday 25 shut.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const G = "#16915a";
export default () => (
  <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood="doubt" title={<>Operación 10: <span className="y">100 €</span></>} src="A las 15:46 de España del jueves 24. Yahoo Finance; NYSE.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>+12,9 % sobre su media</p>
      <div className="fig"><b style={{ color: G }}>+1,3 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Anthropic <Logo name="anthropic" size={34} /></h2>
      <p>Ayer, +10,9 %</p>
      <div className="fig"><b style={{ color: G }}>+3,1 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Más Oracle <Logo name="oracle" size={34} /></h2>
      <p>+18,5 % desde la compra</p>
      <div className="fig"><b style={{ color: G }}>+2,0 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Todo, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>2.133 €</b><small>A las 15:46</small></div>
    </In>
    <In say="siete," tilt={-5} className="tag amber" style={{ left: 250, top: -36, fontSize: 18, zIndex: 3 }}>Hoy cierra a las 19:00 · viernes, cerrado</In>
  </Frame>
);
