// Nico's idea: half price is a bargain, like the three air fryers he bought in the sales (made up, like him). Nvidia 239.24 $ at
// the close of 6 Oct 2026 and 125.57 $ at the close of 10 Dec (Yahoo Finance, data/series.js). He earns 2,000 euros a month and
// saves about 1,000 (the series' premise).
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const Fryer: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="6" y="4" width="78" height="96" rx="20" fill="#15132b" stroke="#fff6e5" strokeWidth="4" />
    <rect x="18" y="46" width="54" height="42" rx="8" fill="#3a3670" />
    <rect x="34" y="60" width="22" height="9" rx="4" fill="#fff6e5" />
    <circle cx="45" cy="26" r="10" fill="#ffb020" />
  </g>
);

export default () => (
  <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} mood="happy" title={<>«¿A mitad de precio? <span className="y">Chollazo</span>»</>} src="Precios de cierre de Nvidia. Yahoo Finance.">
    <In say="Nvidia" how="rise" className="card" style={{ left: 0, top: 6, width: 390, padding: "16px 22px" }}>
      <span className="lab"><Logo name="nvidia" size={50} /> &nbsp;Nvidia</span>
      <span className="num sm" style={{ marginTop: 10, fontSize: 50, opacity: 0.45, textDecoration: "line-through" }}>239,24 $</span>
      <span className="lab">6 de octubre</span>
      <span className="num" style={{ marginTop: 8, fontSize: 76 }}>125,57 $</span>
      <span className="lab">Cierre de ayer</span>
    </In>
    <In say="oferta" tilt={-6} className="tag amber" style={{ left: 250, top: -22, fontSize: 28 }}>−47,5 %</In>
    <In say="freidoras" how="rise" style={{ position: "absolute", left: 424, top: 0 }}>
      <svg viewBox="0 0 290 104" width="250" height="90"><Fryer x={0} /><Fryer x={98} /><Fryer x={196} /></svg>
    </In>
    <In say="freidoras+0.3" tilt={-4} className="tag amber" style={{ left: 560, top: 84, fontSize: 19 }}>3 freidoras · rebajas</In>
    <In say="Gana" how="rise" className="card dark" style={{ left: 424, top: 150, width: 426, padding: "12px 22px", display: "flex", gap: 26 }}>
      <span><span className="lab">Gana al mes</span><span className="num sm" style={{ fontSize: 46 }}>2.000 €</span></span>
      <span><span className="lab">Ahorra</span><span className="num sm y" style={{ fontSize: 46 }}>1.000 €</span></span>
    </In>
    <In say="trader" tilt={4} className="tag amber" style={{ left: 520, top: 286 }}>Trader desde hoy</In>
  </Frame>
);
