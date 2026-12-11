// The day's decision, for the comments. A: the 1,000 paper dollars into Nvidia (-47.5 % from its high of 6 Oct). B: a fund that
// tracks the Nasdaq 100 (-16.8 % from its high of 6 Oct). Closes of 10 Dec 2026 (Yahoo Finance, data/falls.json).
import React from "react";
import { Frame, In, Logo, Nico } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 $", note: "sin invertir" }} lamp={540}>
    <h1 className="mid">Decisión 1: <span className="y">¿A o B?</span></h1>
    <In say="Opción A" className="opt" style={{ left: 72, top: 610 }}>
      <span className="letter">A</span>
      <h2>Todo a Nvidia <Logo name="nvidia" size={48} /></h2>
      <p>Una sola empresa: la que más ha caído de las dos.</p>
      <div className="fig"><b>−47,5 %</b><small>Desde su máximo · cierre de ayer</small></div>
    </In>
    <In say="Opción B" className="opt b" style={{ left: 512, top: 610 }}>
      <span className="letter">B</span>
      <h2>Un fondo del Nasdaq 100</h2>
      <p>Cien empresas: lo que le pase a una pesa menos.</p>
      <div className="fig"><b>−16,8 %</b><small>Desde su máximo · cierre de ayer</small></div>
    </In>
    <Nico x={400} y={1024} size={160} mood="doubt" look={[0, -0.8]} />
    <p className="src" style={{ top: 1246 }}>Nico es un personaje y su cartera es ficticia. No es una recomendación.</p>
  </Frame>
);
