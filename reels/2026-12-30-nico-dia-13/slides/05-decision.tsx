// Operation 13: where today's 100 euros go, at the open of Wed 30 Dec 2026. Figures at 15:46 in Madrid (Yahoo Finance, data/series.js;
// EURUSD 1.0620): Nvidia 137.66 $ (-1.7 % on Tuesday's close 140.11; 1,842 of his 2,375 euros, 77.6 %); Oracle 116.14 $ (+14.6 % since
// the buy, the best of his three); Micron 710.87 $ (seven falls in a row to Tuesday's 712.35; -41.4 % on its high of 1,213.56 on
// 25 Jun 2026); D: sell all NVDA, ORCL and ANT at today's open, everything in cash.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const R = "#d2382c", G = "#16915a";
export default () => (
  <Frame day={13} purse={{ worth: "2.375 €", note: "+8,0 %", tone: "g" }} mood="doubt" title={<>Operación 13: <span className="y">100 €</span></>} src="A las 15:46 de España del miércoles 30. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Ya es casi el 78 % de sus ahorros</p>
      <div className="fig"><b style={{ color: R }}>−1,7 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Oracle <Logo name="oracle" size={34} /></h2>
      <p>La que mejor le va de sus tres</p>
      <div className="fig"><b style={{ color: G }}>+14,6 %</b><small>Desde la compra</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Micron <Logo name="micron" size={34} /></h2>
      <p>Siete caídas seguidas hasta ayer</p>
      <div className="fig"><b style={{ color: R }}>−41 %</b><small>Desde junio</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Todo, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>2.375 €</b><small>A la apertura</small></div>
    </In>
  </Frame>
);
