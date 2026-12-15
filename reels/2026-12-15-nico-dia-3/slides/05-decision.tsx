// Operation 3: where today's 100 euros go, at the open of Tue 15 Dec 2026. Figures at 15:45 in Madrid (Yahoo Finance,
// data/series.js): Oracle 107.52 $ (+9.0 % over Monday's close, 98.60); Nvidia 123.00 $ (-2.2 % since the buy at 125.73), the
// senators' letter on its China licences (TradingKey); VanEck Semiconductor ETF (SMH) -2.8 % on Monday (427.03 to 414.88),
// +1.1 % today (419.31); D sells Oracle and Nvidia, about 1,089 euros to cash.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={3} purse={{ worth: "1.189 €", note: "−0,9 %", tone: "r" }} mood="doubt" title={<>Operación 3: <span className="y">100 € nuevos</span></>} src="A las 15:45 de España del martes 15. Yahoo Finance; TradingKey.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Oracle <Logo name="oracle" size={40} /></h2>
      <p>Tras sus resultados</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+9,0 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Pendiente de lo de China</p>
      <div className="fig"><b style={{ color: "#c5362e" }}>−2,2 %</b><small>Desde la compra</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>SMH: muchas de chips juntas</p>
      <div className="fig"><b style={{ color: "#c5362e" }}>−2,8 %</b><small>El lunes</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Oracle y Nvidia, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>1.189 €</b><small>En la cuenta</small></div>
    </In>
    <In say="freidora." tilt={-5} className="tag amber" style={{ left: 470, top: -34, fontSize: 17, zIndex: 3 }}>Madre: «15 € por la freidora»</In>
  </Frame>
);
