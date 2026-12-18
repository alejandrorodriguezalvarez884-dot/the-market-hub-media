// Day 6, the hook: the count of the day-5 poll read on Fri 18 Dec 2026 at 14:46 UTC by make reelvotes (more Nvidia 12, Micron 10,
// chip fund 1, sell everything 2; series/nico/state.json), and the trade: Nvidia at the first 5-minute bar of Thu 17 Dec, 131.84 $,
// 0.812 shares for 100 euros at 1.0705 dollars a euro; 135.79 at 15:45 in Madrid on Fri 18 Dec; Micron 788.29, -8.3 % over
// Thursday's close (859.81) (Yahoo Finance, data/series.js).
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 12, AMBER], ["B", "Micron", 10, SKY], ["C", "Fondo de chips", 1, "#7ee0a8"], ["D", "Venderlo todo", 2, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  const gap = ease(useProgress("dos votos", 0.5));
  return (
    <Frame day={6} purse={{ worth: "1.637 €", note: "+9,1 %", tone: "g" }} mood={t > 2.5 ? "happy" : "wow"}
      title={<>Nvidia, por <span className="y">dos votos</span></>} src="Encuesta del día 5, recuento del viernes 18 a las 15:46. Precios: Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 12) * 330 * grow), background: letter === "A" ? AMBER : letter === "B" ? "rgba(111,183,255,0.55)" : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: letter === "A" ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
        <div style={{ position: "absolute", left: 66 + 275, top: 30, width: 55, height: 112, border: `4px dashed ${SKY}`, borderLeft: "none", borderRadius: "0 14px 14px 0", opacity: gap }} />
      </div>
      <In say="apertura," how="rise" className="card" style={{ left: 540, top: 0, width: 310, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" size={44} /> &nbsp;Compra</span>
        <span className="num" style={{ marginTop: 8, fontSize: 64 }}>131,84 $</span>
        <span className="lab">Jueves, 15:30</span>
      </In>
      <In say="ochenta" tilt={-4} className="tag" style={{ left: 560, top: 194, fontSize: 24, background: UP, color: "#15132b" }}>Ahora · 135,79 $</In>
      <In say="cae" tilt={3} className="tag" style={{ left: 520, top: 262, fontSize: 22, background: DOWN, color: "#15132b" }}>Micron hoy · −8,3 %</In>
    </Frame>
  );
};
