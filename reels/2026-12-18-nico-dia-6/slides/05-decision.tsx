// Operation 6: where today's 100 euros go, at the open of Fri 18 Dec 2026. Figures at 15:45 in Madrid (Yahoo Finance,
// data/series.js): Nvidia 135.79 $ (-1.4 % today, over 137.77); Micron 788.29 $ (-8.3 % today, over 859.81), after its results
// (CNBC); Oracle 120.32 $ (+0.3 % today, over 120.01); D: sell NVDA and ORCL, everything to cash (1,637 euros at 15:45).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={6} purse={{ worth: "1.637 €", note: "+9,1 %", tone: "g" }} mood="doubt" title={<>Operación 6: <span className="y">100 € nuevos</span></>} src="A las 15:45 de España del viernes 18. Yahoo Finance; CNBC.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>La que más tiene</p>
      <div className="fig"><b style={{ color: "#d1402f" }}>−1,4 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Micron <Logo name="micron" size={40} /></h2>
      <p>Tras sus resultados</p>
      <div className="fig"><b style={{ color: "#d1402f" }}>−8,3 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Más Oracle <Logo name="oracle" size={40} /></h2>
      <p>+18,7 % desde su compra</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+0,3 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Venderlo todo</h2>
      <p>Cobrar la ganancia</p>
      <div className="fig"><b style={{ color: "#15132b" }}>1.637 €</b><small>A las 15:45</small></div>
    </In>
    <In say="Su madre" tilt={-5} className="tag amber" style={{ left: 20, top: -36, fontSize: 17, zIndex: 3 }}>Madre: «¿con 100 € se puede?»</In>
    <In say="curso" tilt={4} className="tag" style={{ left: 480, top: -36, fontSize: 17, zIndex: 3, background: "#fff6e5", color: "#15132b" }}>Enviado: curso de 2 horas</In>
  </Frame>
);
