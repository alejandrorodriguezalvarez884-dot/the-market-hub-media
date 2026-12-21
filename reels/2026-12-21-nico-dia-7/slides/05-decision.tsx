// Operation 7: where the 200 euros in cash go (Friday's 100, not spent after the tie, and today's), at the open of Mon 21 Dec 2026.
// Figures at 15:45 in Madrid (Yahoo Finance, data/series.js): Nvidia 142.26 $ (+0.7 % over 141.22); Anthropic 142.22 $ (-8.3 % over
// 155.07), first day in the Nasdaq 100 (Yahoo Finance, 21 Dec); Oracle 122.69 $ (+1.9 % over 120.46); D: no trade, the 200 euros
// stay in cash (a comment on day 6 said "HOLD").
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

export default () => (
  <Frame day={7} purse={{ worth: "1.802 €", note: "+12,6 %", tone: "g" }} mood="doubt" title={<>Operación 7: <span className="y">200 €</span></>} src="A las 15:45 de España del lunes 21. Yahoo Finance.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>La que más tiene</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+0,7 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Anthropic <Logo name="anthropic" size={36} /></h2>
      <p>1.er día en el Nasdaq 100</p>
      <div className="fig"><b style={{ color: "#d1402f" }}>−8,3 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Más Oracle <Logo name="oracle" size={40} /></h2>
      <p>+21,0 % desde su compra</p>
      <div className="fig"><b style={{ color: "#16915a" }}>+1,9 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>No tocar nada</h2>
      <p>Lo pedisteis en comentarios</p>
      <div className="fig"><b style={{ color: "#15132b" }}>200 €</b><small>En la cuenta</small></div>
    </In>
    <In say="cuñado" tilt={-5} className="tag amber" style={{ left: 20, top: -36, fontSize: 17, zIndex: 3 }}>Cuñado: en línea, sin escribir</In>
    <In say="escribir." tilt={4} className="tag" style={{ left: 480, top: -36, fontSize: 17, zIndex: 3, background: "#fff6e5", color: "#15132b" }}>Audio de 6:02 · sin escuchar</In>
  </Frame>
);
