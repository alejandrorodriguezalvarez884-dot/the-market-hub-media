// Operation 8: where today's 100 euros go, at the open of Tue 22 Dec 2026. Figures at 15:45 in Madrid (Yahoo Finance,
// data/series.js): Nvidia 135.47 $ (-4.2 % over Monday's close 141.44; opened 4.5 % lower); Anthropic 141.26 $ (-4.9 % over 148.50);
// the chip fund VanEck SMH 441.48 $ (-5.2 % over 465.93); D: sell all NVDA, ORCL and ANT at today's open, everything in cash.
// The office lottery ticket (22 Dec, Christmas draw) is Nico's, a character's: it won nothing.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const R = "#d1402f";
export default () => (
  <Frame day={8} purse={{ worth: "1.819 €", note: "+7,0 %", tone: "g" }} mood="doubt" title={<>Operación 8: <span className="y">100 €</span></>} src="A las 15:45 de España del martes 22. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Tras el hueco de la ley</p>
      <div className="fig"><b style={{ color: R }}>−4,2 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Anthropic <Logo name="anthropic" size={34} /></h2>
      <p>−3,6 % desde su compra</p>
      <div className="fig"><b style={{ color: R }}>−4,9 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>VanEck SMH</p>
      <div className="fig"><b style={{ color: R }}>−5,2 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Todo a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>1.819 €</b><small>Ahora</small></div>
    </In>
    <In say="décimo" tilt={-5} className="tag amber" style={{ left: 260, top: -36, fontSize: 18, zIndex: 3 }}>Décimo de la oficina: ni la pedrea</In>
  </Frame>
);
