// Operation 9: where today's 100 euros go, at the open of Wed 23 Dec 2026. Figures at 15:47 in Madrid (Yahoo Finance,
// data/series.js): Anthropic 146.01 $ (+5.9 % over Tuesday's close 137.85); Nvidia 135.96 $ (+0.8 % over 134.93); Invesco QQQ, the
// Nasdaq 100 fund, 672.41 $ (+0.5 % over Tuesday's last 5-minute bar, 669.17); D: no trade, the 100 euros stay in cash. NYSE: Thursday
// 24 Dec closes at 13:00 New York (19:00 in Madrid), Friday 25 shut.
import React from "react";
import { Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const G = "#16915a";
export default () => (
  <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood="doubt" title={<>Operación 9: <span className="y">100 €</span></>} src="A las 15:47 de España del miércoles 23. Yahoo Finance; NYSE.">
    <In say="Opción A" className="opt xs" style={{ left: 0, top: 0 }}>
      <span className="letter">A</span>
      <h2>Más Anthropic <Logo name="anthropic" size={34} /></h2>
      <p>Lock-up el 5 de enero</p>
      <div className="fig"><b style={{ color: G }}>+5,9 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción B" className="opt xs b" style={{ left: 433, top: 0 }}>
      <span className="letter">B</span>
      <h2>Más Nvidia <Logo name="nvidia" size={40} /></h2>
      <p>La ley, sin firmar</p>
      <div className="fig"><b style={{ color: G }}>+0,8 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción C" className="opt xs c" style={{ left: 0, top: 186 }}>
      <span className="letter">C</span>
      <h2>Fondo Nasdaq 100</h2>
      <p>Invesco QQQ: las cien</p>
      <div className="fig"><b style={{ color: G }}>+0,5 %</b><small>Hoy</small></div>
    </In>
    <In say="Opción D" className="opt xs d" style={{ left: 433, top: 186 }}>
      <span className="letter">D</span>
      <h2>No tocar nada</h2>
      <p>Los 100 €, en la cuenta</p>
      <div className="fig"><b style={{ color: "#15132b" }}>100 €</b><small>Quietos</small></div>
    </In>
    <In say="antes," tilt={-5} className="tag amber" style={{ left: 250, top: -36, fontSize: 18, zIndex: 3 }}>Jueves cierra a las 19:00 · viernes, cerrado</In>
  </Frame>
);
