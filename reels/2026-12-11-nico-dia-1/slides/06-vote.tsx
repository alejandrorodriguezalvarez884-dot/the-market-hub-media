// The vote: the most voted answer in the comments is what Nico buys today, 11 Dec, at the price of Wall Street's open; the next
// episode (Monday 14 Dec) tells it. From then on he has 100 euros more every market day, and one answer is always to hold or to
// sell everything. Ideas written in the comments may become answers.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Me, Nico, SKY } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const beat = (shift: number) => 1 + Math.max(0, Math.sin((t + shift) * 4.2)) * 0.07;
  const round = { width: 168, height: 168, lineHeight: "148px", fontSize: 108 };
  const dots: [string, number, number, string, number][] = [["A", 80, 640, AMBER, -5], ["B", 272, 656, SKY, 5], ["C", 80, 818, "#7ee0a8", 4], ["D", 272, 834, "#ff9fc0", -4]];
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={300}>
      <h1 className="mid">Decides tú: <span className="y">comenta A, B, C o D</span></h1>
      {dots.map(([letter, left, top, color, turn], i) => (
        <div key={letter} className="vote" style={{ ...round, left, top, background: color, transform: `scale(${beat(i * 0.4)}) rotate(${turn}deg)` }}>{letter}</div>
      ))}
      <Nico x={600} y={650} size={310} mood="doubt" look={[-0.9, 0.2]} />
      <In say="votado" how="rise" className="card" style={{ left: 72, top: 1010, width: 858, padding: "18px 26px" }}>
        <span className="lab">Lo más votado</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 38, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Es lo que Nico compra hoy, al precio de la apertura de Wall Street</span>
      </In>
      <In say="cien" tilt={5} className="tag amber" style={{ left: 630, top: 978, fontSize: 26 }}>+100 € cada día</In>
      <In say="idea" tilt={-4} className="tag" style={{ left: 440, top: 930, fontSize: 24 }}>¿Otra idea? Escríbela</In>
      <In say="cuñado" tilt={-5} className="tag amber" style={{ left: 560, top: 1190, fontSize: 26 }}>Votos del cuñado: 2</In>
      <Me small="Día 2 · el lunes" style={{ left: 72, top: 1180 }}>Nico y la caída</Me>
    </Frame>
  );
};
