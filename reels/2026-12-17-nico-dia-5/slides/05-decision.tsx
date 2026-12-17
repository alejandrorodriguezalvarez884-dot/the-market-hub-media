// Operation 5: where today's 100 euros go, at the open of Thu 17 Dec 2026. Figures at 15:45 in Madrid (Yahoo Finance,
// data/series.js): Nvidia 133.75 $ (+8.5 % today, over 123.28); Micron 817.70 $ (+2.0 % today, over 801.79), results after Thursday's
// close (Unusual Whales; Investing.com); VanEck Semiconductor (SMH) 454.24 $ (+5.1 % today, over 432.29); D: sell NVDA and ORCL,
// everything to cash (1,511 euros at 15:45).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={5} purse={{ worth: "1.511 €", note: "+7,9 %", tone: "g" }} mood="doubt" title={<>Operación 5: <span className="y">100 € nuevos</span></>} src="A las 15:45 de España del jueves 17. Yahoo Finance; Unusual Whales.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>La que ya tiene</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+8,5 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Micron <Logo name="micron" size={40} /></h2>
      <p>Resultados esta noche</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+2,0 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>Muchas empresas de chips</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+5,1 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Todo, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>1.511 €</b><small>A las 15:45</small></div>
    </In>
    <In say="empezar." tilt={-5} className="tag amber" style={{ left: 420, top: -34, fontSize: 17, zIndex: 3 }}>Madre: «¿cuánto hace falta?»</In>
  </Frame>
);
