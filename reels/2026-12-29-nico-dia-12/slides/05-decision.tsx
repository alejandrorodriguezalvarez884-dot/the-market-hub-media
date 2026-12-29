// Operation 12: where today's 100 euros go, at the open of Tue 29 Dec 2026. Figures at 15:47 in Madrid (Yahoo Finance, data/series.js;
// EURUSD 1.0677): Nvidia 141.34 $ (-0.4 % on Monday's close 141.85; 77 % of his savings); Anthropic 156.74 $ (+1.7 % on 154.16, the only
// one of his three up today); IEF, iShares 7-10 Year Treasury Bond ETF, 90.52 $ (-0.2 % on 90.72); D: no trade, the 100 euros stay in cash.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const R = "#d2382c", G = "#16915a";
export default () => (
  <Frame day={12} purse={{ worth: "2.321 €", note: "+10,5 %", tone: "g" }} mood="doubt" title={<>Operación 12: <span className="y">100 €</span></>} src="A las 15:47 de España del martes 29. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Ya es el 77 % de sus ahorros</p>
      <div className="fig"><b style={{ color: R }}>−0,4 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Anthropic <Logo name="anthropic" size={34} /></h2>
      <p>La única de sus tres que sube</p>
      <div className="fig"><b style={{ color: G }}>+1,7 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de bonos</h2>
      <p>Del Tesoro de EE. UU., 7 a 10 años</p>
      <div className="fig"><b style={{ color: R }}>−0,2 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>No tocar nada</h2>
      <p>Los 100 €, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>100 €</b><small>Sin invertir</small></div>
    </In>
  </Frame>
);
