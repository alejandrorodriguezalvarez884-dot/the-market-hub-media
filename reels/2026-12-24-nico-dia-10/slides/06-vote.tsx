// The vote, in the poll under the caption (poll.json): the most voted answer is what Nico does today, Thu 24 Dec 2026, at the
// price of Wall Street's open; the next episode (Mon 28 Dec, day 11; Friday 25 shut, NYSE) tells it. His mother, the course and the
// dinner are the characters'; the Santa hat on the cat is drawn in Frame from day 10.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Me, SKY } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const beat = (shift: number) => 1 + Math.max(0, Math.sin((t + shift) * 4.2)) * 0.07;
  const round = { width: 128, height: 128, lineHeight: "110px", fontSize: 82, borderWidth: 8 };
  const dots: [string, string, number][] = [["A", AMBER, -5], ["B", SKY, 5], ["C", "#7ee0a8", 4], ["D", "#ff9fc0", -4]];
  return (
    <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood="happy" title={<>Vota en la <span className="y">encuesta</span></>}>
      {dots.map(([letter, color, turn], i) => (
        <div key={letter} className="vote" style={{ ...round, left: i * 142, top: 4, background: color, transform: `scale(${beat(i * 0.4)}) rotate(${turn}deg)` }}>{letter}</div>
      ))}
      <Me small="Día 11" style={{ left: 600, top: 26 }}>El lunes</Me>
      <In say="idea" tilt={2} className="tag" style={{ left: 0, top: 160, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>¿Otra idea? Escríbela en comentarios</In>
      <In say="votado" how="rise" className="card" style={{ left: 0, top: 214, width: 850, padding: "12px 22px" }}>
        <span className="lab">Lo más votado</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Es lo que Nico hace hoy, al precio de la apertura de Wall Street</span>
      </In>
      <In say="curso." tilt={-3} className="tag amber" style={{ left: 30, top: 336, fontSize: 18 }}>Su madre: minuto 20</In>
      <In say="postre." tilt={3} className="tag" style={{ left: 440, top: 334, fontSize: 18, background: "#fff6e5", color: "#15132b" }}>Preguntas para el postre</In>
    </Frame>
  );
};
