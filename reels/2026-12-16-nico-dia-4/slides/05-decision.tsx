// Operation 4: where today's 100 euros go, at the open of Wed 16 Dec 2026. Figures at 15:45 in Madrid (Yahoo Finance,
// data/series.js): Oracle 113.86 $ (+12.3 % since the buy at 101.38); Nvidia 122.48 $ (+2.7 % today, over 119.22); Micron 783.12 $
// (+5.4 % today, over 743.26), results of its fiscal Q1 2027 on Thu 17 Dec after the close (BigGo); D: no trade, the 100 stay in cash.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={4} purse={{ worth: "1.297 €", note: "−0,3 %", tone: "r" }} mood="doubt" title={<>Operación 4: <span className="y">100 € nuevos</span></>} src="A las 15:45 de España del miércoles 16. Yahoo Finance; BigGo.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Oracle <Logo name="oracle" size={40} /></h2>
      <p>La que ya tiene</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+12,3 %</b><small>Desde la compra</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Baja su precio medio</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+2,7 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Micron <Logo name="micron" size={40} /></h2>
      <p>Resultados el jueves, de noche</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+5,4 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>No tocar nada</h2>
      <p>Los 100 €, a la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>100 €</b><small>En la cuenta</small></div>
    </In>
    <In say="Oracle." tilt={-5} className="tag amber" style={{ left: 440, top: -34, fontSize: 17, zIndex: 3 }}>Madre: «¿y lo de Oracle?»</In>
  </Frame>
);
