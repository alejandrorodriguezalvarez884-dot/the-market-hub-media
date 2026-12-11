// The vote: the most voted answer in the comments is what Nico buys today, 11 Dec, at the price of Wall Street's open; the next episode (Monday 14 Dec) tells it.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Me, Nico, SKY } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const beat = (shift: number) => 1 + Math.max(0, Math.sin((t + shift) * 4.2)) * 0.07;
  const round = { width: 210, height: 210, lineHeight: "188px", fontSize: 140 };
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={300}>
      <h1>Decides tú: <span className="y">comenta A o B</span></h1>
      <div className="vote" style={{ ...round, left: 80, top: 680, background: AMBER, transform: `scale(${beat(0)}) rotate(-5deg)` }}>A</div>
      <div className="vote" style={{ ...round, left: 330, top: 720, background: SKY, transform: `scale(${beat(0.75)}) rotate(5deg)` }}>B</div>
      <Nico x={600} y={650} size={310} mood="doubt" look={[-0.9, 0.2]} />
      <In say="votado" how="rise" className="card" style={{ left: 72, top: 1000, width: 858, padding: "20px 26px" }}>
        <span className="lab">Lo más votado</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 40, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Es lo que Nico compra hoy, al precio de la apertura de Wall Street</span>
      </In>
      <In say="cuñado" tilt={-5} className="tag amber" style={{ left: 560, top: 1186, fontSize: 26 }}>Votos del cuñado: 2</In>
      <Me small="Día 2 · el lunes" style={{ left: 72, top: 1180 }}>Nico y la caída</Me>
    </Frame>
  );
};
