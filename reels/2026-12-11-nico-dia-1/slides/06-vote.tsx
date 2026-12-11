// The vote, in the poll the owner pins in the comments from the app (the API cannot make one): the most voted answer is what Nico buys today, 11 Dec, at the price of Wall Street's open; the next
// episode (Monday 14 Dec) tells it. From then on he has 100 euros more every market day, and one answer is always to hold or to
// sell everything. Ideas written in the comments may become answers.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Me, SKY } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const beat = (shift: number) => 1 + Math.max(0, Math.sin((t + shift) * 4.2)) * 0.07;
  const round = { width: 128, height: 128, lineHeight: "110px", fontSize: 82, borderWidth: 8 };
  const dots: [string, string, number][] = [["A", AMBER, -5], ["B", SKY, 5], ["C", "#7ee0a8", 4], ["D", "#ff9fc0", -4]];
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} mood="doubt" title={<>Vota en la <span className="y">encuesta de los comentarios</span></>}>
      {dots.map(([letter, color, turn], i) => (
        <div key={letter} className="vote" style={{ ...round, left: i * 142, top: 4, background: color, transform: `scale(${beat(i * 0.4)}) rotate(${turn}deg)` }}>{letter}</div>
      ))}
      <Me small="Día 2" style={{ left: 600, top: 26 }}>El lunes</Me>
      <In say="votado" how="rise" className="card" style={{ left: 0, top: 158, width: 850, padding: "12px 22px" }}>
        <span className="lab">Lo más votado</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Es lo que Nico compra hoy, al precio de la apertura de Wall Street</span>
      </In>
      <In say="cien" tilt={-3} className="tag amber" style={{ left: 0, top: 318, fontSize: 20 }}>+100 € cada día</In>
      <In say="idea" tilt={2} className="tag" style={{ left: 262, top: 322, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>¿Otra idea? Escríbela</In>
      <In say="cuñado" tilt={-3} className="tag amber" style={{ left: 606, top: 318, fontSize: 20 }}>Cuñado: 2 votos</In>
    </Frame>
  );
};
