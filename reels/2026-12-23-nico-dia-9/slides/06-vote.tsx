// The vote, in the poll under the caption (poll.json): the most voted answer is what Nico does today, Wed 23 Dec 2026, at the
// price of Wall Street's open; the next episode (Thu 24 Dec, day 10) tells it. The dinner at his mother's, the brother-in-law and the
// turrón (drawn in Frame from day 9) are the characters'.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Me, SKY } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const beat = (shift: number) => 1 + Math.max(0, Math.sin((t + shift) * 4.2)) * 0.07;
  const round = { width: 128, height: 128, lineHeight: "110px", fontSize: 82, borderWidth: 8 };
  const dots: [string, string, number][] = [["A", AMBER, -5], ["B", SKY, 5], ["C", "#7ee0a8", 4], ["D", "#ff9fc0", -4]];
  return (
    <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood="happy" title={<>Vota en la <span className="y">encuesta</span></>}>
      {dots.map(([letter, color, turn], i) => (
        <div key={letter} className="vote" style={{ ...round, left: i * 142, top: 4, background: color, transform: `scale(${beat(i * 0.4)}) rotate(${turn}deg)` }}>{letter}</div>
      ))}
      <Me small="Día 10" style={{ left: 600, top: 26 }}>Mañana</Me>
      <In say="idea" tilt={2} className="tag" style={{ left: 0, top: 160, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>¿Otra idea? Escríbela en comentarios</In>
      <In say="votado" how="rise" className="card" style={{ left: 0, top: 214, width: 850, padding: "12px 22px" }}>
        <span className="lab">Lo más votado</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Es lo que Nico hace hoy, al precio de la apertura de Wall Street</span>
      </In>
      <In say="cuñado." tilt={-3} className="tag amber" style={{ left: 60, top: 336, fontSize: 20 }}>Nochebuena · con el cuñado</In>
      <In say="empezado." tilt={3} className="tag" style={{ left: 470, top: 334, fontSize: 18, background: "#fff6e5", color: "#15132b" }}>Turrón: ya empezado</In>
    </Frame>
  );
};
