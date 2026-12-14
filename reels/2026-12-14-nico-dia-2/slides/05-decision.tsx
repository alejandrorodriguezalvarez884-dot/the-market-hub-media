// Operation 2: where today's 100 euros go, at the open of Mon 14 Dec 2026. Figures at 15:46 in Madrid (Yahoo Finance,
// data/series.js): Nvidia 129.16 $ (+1.3 % today); Oracle 102.81 $ (+5.8 % today), -58.6 % from its highest close of twelve
// months (248.15, 1 Jun), results tonight after the close (Oracle); Invesco QQQ 649.54 $ (+1.4 % today), 35 votes on Friday.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={2} purse={{ worth: "1.132 €", note: "+2,9 %", tone: "g" }} mood="doubt" title={<>Operación 2: <span className="y">100 € nuevos</span></>} src="A las 15:46 de España del lunes 14. Yahoo Finance; Oracle.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Los 100 €, a lo que ya tiene</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+1,3 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Oracle <Logo name="oracle" size={40} /></h2>
      <p>Resultados esta noche</p>
      <div className="fig"><b>−58,6 %</b><small>Desde máx. 12 meses</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo Nasdaq 100</h2>
      <p>2.º más votado el viernes</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+1,4 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>No tocar nada</h2>
      <p>Los 100 €, en la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>100 €</b><small>Sin invertir</small></div>
    </In>
    <In say="freidora" tilt={-5} className="tag amber" style={{ left: 620, top: -34, fontSize: 19, zIndex: 3 }}>Freidora: se vende</In>
  </Frame>
);
