// Day 14, the hook: the count of the day-13 poll read on Thu 31 Dec 2026 at 14:46 UTC by make reelvotes (more Nvidia 0, more
// Oracle 1, Micron 0, sell everything 1; no comments; series/nico/state.json): a tie, so Nico made no trade. The coin standing on its
// edge (drawn in Frame from day 7, after the day-6 tie) is the character's.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 0, AMBER], ["B", "Más Oracle", 1, SKY], ["C", "Micron", 0, "#7ee0a8"], ["D", "Venderlo todo", 1, "#ff9fc0"]];

export default () => {
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={14} purse={{ worth: "2.441 €", note: "+6,1 %", tone: "g" }} mood="doubt"
      title={<><span className="y">Empate</span>: 1 a 1</>} src="Encuesta del día 13, recuento del jueves 31, 15:46. Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, n * 330 * grow), background: n === 1 ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 1 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="nada." how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "10px 18px" }}>
        <span className="lab">Operación 13</span>
        <span className="num sm" style={{ fontSize: 40 }}>Sin operar</span>
        <span className="lab" style={{ marginTop: 2, letterSpacing: 0 }}>100 € siguen en la cuenta</span>
      </In>
      <In say="canto." tilt={-3} className="tag" style={{ left: 540, top: 200, fontSize: 21, background: "#fff6e5", color: "#15132b" }}>La moneda: de canto</In>
      <In say="tirar." tilt={3} className="tag amber" style={{ left: 560, top: 270, fontSize: 19 }}>Desde el día 6</In>
    </Frame>
  );
};
