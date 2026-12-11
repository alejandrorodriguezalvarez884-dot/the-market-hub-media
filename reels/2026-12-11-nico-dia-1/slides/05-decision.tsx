// The day's trade, for the comments: four answers. How far each is from its highest close of the last twelve months, at the close
// of 10 Dec 2026 (Yahoo Finance, data/series.js): Nvidia -47.5 % (6 Oct), CoreWeave -68.2 % (137.98 on 6 May to 43.93), the
// VanEck Semiconductor ETF -38.2 % (668.91 on 22 Jun to 413.49), the Nasdaq 100 -16.8 % (6 Oct).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={540}>
    <h1 className="mid">Operación 1: <span className="y">¿qué compra?</span></h1>
    <In say="Opción A" className="opt sm" style={{ left: 72, top: 590 }}>
      <span className="letter">A</span>
      <h2>Nvidia <Logo name="nvidia" size={44} /></h2>
      <p>Lo que dice el cuñado. Una sola empresa.</p>
      <div className="fig"><b>−47,5 %</b><small>Desde su máximo de 12 meses</small></div>
    </In>
    <In say="Opción B" className="opt sm b" style={{ left: 512, top: 590 }}>
      <span className="letter">B</span>
      <h2>CoreWeave <Logo name="coreweave" size={44} /></h2>
      <p>Alquila chips de IA. La que más ha caído.</p>
      <div className="fig"><b>−68,2 %</b><small>Desde su máximo de 12 meses</small></div>
    </In>
    <In say="Opción C" className="opt sm c" style={{ left: 72, top: 906 }}>
      <span className="letter">C</span>
      <h2>Fondo de chips</h2>
      <p>Un ETF con las empresas de semiconductores.</p>
      <div className="fig"><b>−38,2 %</b><small>Desde su máximo de 12 meses</small></div>
    </In>
    <In say="Opción D" className="opt sm d" style={{ left: 512, top: 906 }}>
      <span className="letter">D</span>
      <h2>Fondo del Nasdaq 100</h2>
      <p>Cien empresas: cada una pesa menos.</p>
      <div className="fig"><b>−16,8 %</b><small>Desde su máximo de 12 meses</small></div>
    </In>
    <p className="src" style={{ top: 1232 }}>Al cierre del jueves 10 de diciembre de 2026. Yahoo Finance.</p>
  </Frame>
);
