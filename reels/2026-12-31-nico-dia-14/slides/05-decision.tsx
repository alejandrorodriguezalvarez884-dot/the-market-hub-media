// Operation 14: where the 200 euros in cash go (yesterday's 100, not spent after the tie, and today's), at the open of Thu 31 Dec 2026.
// Figures at 15:46 in Madrid (Yahoo Finance, data/series.js; EURUSD 1.0574): Oracle 111.90 $ (+10.4 % since the buy); Nvidia 135.65 $
// (1,823 of his 2,441 euros, 74.7 %); the chip fund SMH 433.73 $, +20.4 % on its close of 31 Dec 2025 (360.13); D: sell all NVDA, ORCL
// and ANT at today's open, everything in cash. A and D are the two answers that tied in the day-13 poll.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const R = "#d2382c", G = "#16915a";
export default () => (
  <Frame day={14} purse={{ worth: "2.441 €", note: "+6,1 %", tone: "g" }} mood="doubt" title={<>Operación 14: <span className="y">200 €</span></>} src="A las 15:46 de España del jueves 31. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Oracle <Logo name="oracle" size={34} /></h2>
      <p>La que empató ayer</p>
      <div className="fig"><b style={{ color: G }}>+10,4 %</b><small>Desde la compra</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Ya es el 75 % de sus ahorros</p>
      <div className="fig"><b style={{ color: R }}>−27 %</b><small>En 2026</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>VanEck SMH, muchas a la vez</p>
      <div className="fig"><b style={{ color: G }}>+20 %</b><small>En 2026</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>La otra que empató</p>
      <div className="fig"><b style={{ color: "#15132b" }}>2.441 €</b><small>A la apertura</small></div>
    </In>
  </Frame>
);
