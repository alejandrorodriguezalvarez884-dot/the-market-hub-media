// Day 3, the hook: the count of the day-2 poll read on Tue 15 Dec 2026 at 14:45 UTC by make reelvotes (Oracle 21, more Nvidia 15,
// Nasdaq 100 fund 2, hold 4; series/nico/state.json), and the trade: Oracle at the first 5-minute bar of Mon 14 Dec, 101.38 $,
// 1.0617 shares for 100 euros at 1.0764 dollars a euro (Yahoo Finance, data/series.js). The bars are on screen from frame 0.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 15, AMBER], ["B", "Oracle", 21, SKY], ["C", "Fondo Nasdaq 100", 2, "#7ee0a8"], ["D", "No tocar nada", 4, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={3} purse={{ worth: "1.189 €", note: "−0,9 %", tone: "r" }} mood={t > 2.5 ? "happy" : "wow"}
      title={<>Ganó <span className="y">Oracle</span>, no la del cuñado</>} src="Encuesta del día 2, recuento del martes 15 a las 15:45. Precio: Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 21) * 330 * grow), background: letter === "B" ? SKY : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: letter === "B" ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="apertura" how="rise" className="card" style={{ left: 540, top: 0, width: 310, padding: "14px 20px" }}>
        <span className="lab"><Logo name="oracle" size={44} /> &nbsp;Compra</span>
        <span className="num" style={{ marginTop: 8, fontSize: 64 }}>101,38 $</span>
        <span className="lab">Lunes, 15:30</span>
      </In>
      <In say="pico." tilt={-4} className="tag amber" style={{ left: 560, top: 214, fontSize: 24 }}>1,0617 acciones</In>
      <In say="Nvidia." tilt={3} className="tag" style={{ left: 540, top: 290, fontSize: 21, background: "#fff6e5", color: "#15132b" }}>Cuñado · votó Nvidia</In>
    </Frame>
  );
};
