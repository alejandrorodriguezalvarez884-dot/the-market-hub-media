// Day 11, the hook: the count of the day-10 poll read on Mon 28 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 18, more
// Anthropic 4, more Oracle 4, sell everything 4; no comments; series/nico/state.json): A wins. Nico bought Nvidia with the 100 euros at
// Thursday's open, the first 5-minute bar of 24 Dec (14:30 UTC): 141.90 $, euro 1.0711 (Yahoo Finance, data/series.js): 107.11 $ =
// 0.7548 shares. Today at 15:47 in Madrid: 138.26 $ (data/series.js), -2.6 % since the buy. The brother-in-law and his mug are the
// characters'.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 18, AMBER], ["B", "Más Anthropic", 4, SKY], ["C", "Más Oracle", 4, "#7ee0a8"], ["D", "Venderlo todo", 4, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={11} purse={{ worth: "2.179 €", note: "+8,9 %", tone: "g" }} mood={t > 6 ? "doubt" : "happy"}
      title={<>Gana <span className="y">más Nvidia</span></>} src="Encuesta del día 10, recuento del lunes 28, 15:45. Yahoo Finance, 15:47.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 18) * 330 * grow), background: n === 18 ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 18 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="compró" how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "8px 18px" }}>
        <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Compra, jueves</span>
        <span className="num sm" style={{ fontSize: 44 }}>141,90 $</span>
        <span className="lab" style={{ marginTop: 2, letterSpacing: 0 }}>0,7548 acc. · 100 €</span>
      </In>
      <In say="Hoy" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Hoy, 15:47</span><span className="num sm" style={{ fontSize: 40, color: DOWN }}>138,26 $ <small style={{ fontSize: 24 }}>−2,6 %</small></span>
      </In>
      <In say="taza:" tilt={-3} className="tag amber" style={{ left: 560, top: 290, fontSize: 19 }}>Regalo: taza «TU ASESOR»</In>
    </Frame>
  );
};
