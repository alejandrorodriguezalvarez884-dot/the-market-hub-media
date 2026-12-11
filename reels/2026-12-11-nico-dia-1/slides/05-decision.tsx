// The day's trade, for the comments: four answers. How far each is from its highest close of the last twelve months, at the close
// of 10 Dec 2026 (Yahoo Finance, data/series.js): Nvidia -47.5 % (6 Oct), Nebius -68.5 % (286.69 on 18 Jun to 90.23), the
// VanEck Semiconductor ETF -38.2 % (668.91 on 22 Jun to 413.49), the Nasdaq 100 -16.8 % (6 Oct).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} mood="doubt" title={<>Operación 1: <span className="y">¿qué compra?</span></>} src="Al cierre del jueves 10 de diciembre de 2026. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>Lo que dice el cuñado</p>
      <div className="fig"><b>−47,5 %</b><small>Desde máx. 12 meses</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Nebius <Logo name="nebius" size={40} /></h2>
      <p>Una nube para IA</p>
      <div className="fig"><b>−68,5 %</b><small>Desde máx. 12 meses</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>Un ETF de semiconductores</p>
      <div className="fig"><b>−38,2 %</b><small>Desde máx. 12 meses</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>Fondo Nasdaq 100</h2>
      <p>Cien empresas a la vez</p>
      <div className="fig"><b>−16,8 %</b><small>Desde máx. 12 meses</small></div>
    </In>
  </Frame>
);
