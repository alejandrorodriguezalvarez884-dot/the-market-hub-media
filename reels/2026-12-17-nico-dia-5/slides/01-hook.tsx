// Day 5, the hook: the count of the day-4 poll read on Thu 17 Dec 2026 at 14:45 UTC by make reelvotes (more Oracle 4, more Nvidia 20,
// Micron 11, hold 1; series/nico/state.json), and the trade: Nvidia at the first 5-minute bar of Wed 16 Dec, 123.15 $, 0.8697 shares
// for 100 euros at 1.0710 dollars a euro; 133.75 at 15:45 in Madrid on Thu 17 Dec (Yahoo Finance, data/series.js).
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Oracle", 4, AMBER], ["B", "Más Nvidia", 20, SKY], ["C", "Micron", 11, "#7ee0a8"], ["D", "No tocar nada", 1, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={5} purse={{ worth: "1.511 €", note: "+7,9 %", tone: "g" }} mood={t > 2.5 ? "happy" : "wow"}
      title={<>Otra vez <span className="y">más Nvidia</span></>} src="Encuesta del día 4, recuento del jueves 17 a las 15:45. Precios: Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 20) * 330 * grow), background: letter === "B" ? SKY : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: letter === "B" ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="apertura," how="rise" className="card" style={{ left: 540, top: 0, width: 310, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" size={44} /> &nbsp;Compra</span>
        <span className="num" style={{ marginTop: 8, fontSize: 64 }}>123,15 $</span>
        <span className="lab">Miércoles, 15:30</span>
      </In>
      <In say="vale" tilt={-4} className="tag" style={{ left: 560, top: 194, fontSize: 24, background: UP, color: "#15132b" }}>Hoy · 133,75 $</In>
      <In say="audio" tilt={3} className="tag" style={{ left: 520, top: 262, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>Cuñado · audio de 6:02</In>
    </Frame>
  );
};
