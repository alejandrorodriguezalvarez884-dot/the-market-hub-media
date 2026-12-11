// Nico's idea: half price looks like a bargain. Nvidia 239.24 $ at the close of 6 Oct 2026 and 125.57 $ at the close of
// 10 Dec (Yahoo Finance, data/series.js). His 1,000 dollars are made up: a paper portfolio.
import React from "react";
import { Frame, In, Logo, Nico } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={1} purse={{ worth: "1.000 $", note: "sin invertir" }} lamp={300}>
    <h1 className="mid">«Si está a mitad de precio, <span className="y">es una oferta</span>»</h1>
    <Nico x={56} y={736} size={370} mood="happy" look={[0.8, -0.2]} />
    <In say="mitad" how="rise" className="card" style={{ left: 480, top: 700, width: 450 }}>
      <span className="lab"><Logo name="nvidia" size={56} /> &nbsp;Nvidia</span>
      <span className="num sm" style={{ marginTop: 14, opacity: 0.45, textDecoration: "line-through" }}>239,24 $</span>
      <span className="lab">6 de octubre</span>
      <span className="num" style={{ marginTop: 10 }}>125,57 $</span>
      <span className="lab">Cierre de ayer</span>
    </In>
    <In say="oferta" tilt={-6} className="tag amber" style={{ left: 716, top: 668, fontSize: 30 }}>−47,5 %</In>
    <In say="mil" how="rise" className="card dark" style={{ left: 480, top: 1030, width: 450, padding: "16px 26px" }}>
      <span className="lab">Lo que tiene Nico</span>
      <span className="num sm">1.000 $</span>
    </In>
    <In say="mentira" tilt={4} className="tag amber" style={{ left: 520, top: 1152 }}>De mentira · en papel</In>
    <p className="src" style={{ top: 1240 }}>Precios de cierre de Nvidia. Yahoo Finance.</p>
  </Frame>
);
