// Nico's idea: half price is a bargain, like the three air fryers he bought in the sales (made up, like him). Nvidia 239.24 $ at
// the close of 6 Oct 2026 and 125.57 $ at the close of 10 Dec (Yahoo Finance, data/series.js). He earns 2,000 euros a month and
// saves about 1,000 (the series' premise).
import React from "react";
import { Frame, In, Logo, Nico } from "../../../remotion/src/series/nico/nico";

const Fryer: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="6" y="4" width="78" height="96" rx="20" fill="#15132b" stroke="#fff6e5" strokeWidth="4" />
    <rect x="18" y="46" width="54" height="42" rx="8" fill="#3a3670" />
    <rect x="34" y="60" width="22" height="9" rx="4" fill="#fff6e5" />
    <circle cx="45" cy="26" r="10" fill="#ffb020" />
  </g>
);

export default () => (
  <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={300}>
    <h1 className="mid">«¿A mitad de precio? <span className="y">Chollazo</span>»</h1>
    <In say="freidoras" how="rise" style={{ position: "absolute", left: 72, top: 636 }}>
      <svg viewBox="0 0 290 104" width="290" height="104"><Fryer x={0} /><Fryer x={98} /><Fryer x={196} /></svg>
    </In>
    <In say="freidoras+0.3" tilt={-4} className="tag amber" style={{ left: 150, top: 740, fontSize: 20 }}>3 freidoras · rebajas</In>
    <Nico x={66} y={776} size={340} mood="happy" look={[0.8, -0.2]} />
    <In say="Nvidia" how="rise" className="card" style={{ left: 480, top: 680, width: 450 }}>
      <span className="lab"><Logo name="nvidia" size={56} /> &nbsp;Nvidia</span>
      <span className="num sm" style={{ marginTop: 14, opacity: 0.45, textDecoration: "line-through" }}>239,24 $</span>
      <span className="lab">6 de octubre</span>
      <span className="num" style={{ marginTop: 10 }}>125,57 $</span>
      <span className="lab">Cierre de ayer</span>
    </In>
    <In say="oferta" tilt={-6} className="tag amber" style={{ left: 716, top: 648, fontSize: 30 }}>−47,5 %</In>
    <In say="Gana" how="rise" className="card dark" style={{ left: 480, top: 1012, width: 450, padding: "16px 26px", display: "flex", gap: 30 }}>
      <span><span className="lab">Gana al mes</span><span className="num sm" style={{ fontSize: 50 }}>2.000 €</span></span>
      <span><span className="lab">Ahorra</span><span className="num sm y" style={{ fontSize: 50 }}>1.000 €</span></span>
    </In>
    <In say="trader" tilt={4} className="tag amber" style={{ left: 560, top: 1140 }}>Trader desde hoy</In>
    <p className="src" style={{ top: 1244 }}>Precios de cierre de Nvidia. Yahoo Finance.</p>
  </Frame>
);
