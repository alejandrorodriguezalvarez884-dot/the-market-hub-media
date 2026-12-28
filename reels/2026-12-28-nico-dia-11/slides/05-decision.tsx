// Operation 11: where today's 100 euros go, at the open of Mon 28 Dec 2026. Figures at 15:47 in Madrid (Yahoo Finance, data/series.js;
// EURUSD 1.0675): Nvidia 138.26 $ (-2.5 % on Thursday's close 141.83; 75 % of his savings); Anthropic 154.72 $ (-1.5 % on 157.05);
// SPY, the SPDR fund that copies the S&P 500 (500 companies), 735.40 $ (-0.7 % on 740.23; the index -0.6 %); D: sell all NVDA, ORCL
// and ANT at today's open; everything, today's 100 included, stays in cash (2,179 euros at 15:47).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const R = "#d2382c";
export default () => (
  <Frame day={11} purse={{ worth: "2.179 €", note: "+8,9 %", tone: "g" }} mood="doubt" title={<>Operación 11: <span className="y">100 €</span></>} src="A las 15:47 de España del lunes 28. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Ya es el 75 % de sus ahorros</p>
      <div className="fig"><b style={{ color: R }}>−2,5 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Anthropic <Logo name="anthropic" size={34} /></h2>
      <p>+5,8 % sobre su media</p>
      <div className="fig"><b style={{ color: R }}>−1,5 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo S&amp;P 500</h2>
      <p>Las 500 del índice, en uno</p>
      <div className="fig"><b style={{ color: R }}>−0,6 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Todo, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>2.179 €</b><small>A las 15:47</small></div>
    </In>
  </Frame>
);
