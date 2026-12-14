// Day 2, the hook: the count of the day-1 poll read on Fri 11 Dec 2026 at 18:58 UTC by make reelvotes (Nvidia 46, Nebius 18,
// chip fund 12, Nasdaq 100 fund 35; series/nico/state.json), and the trade: Nvidia at the first 5-minute bar of 11 Dec,
// 125.73 $, 8.593 shares for 1,000 euros at 1.0804 dollars a euro (Yahoo Finance, data/series.js). The bars are on screen from frame 0.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Nvidia", 46, AMBER], ["B", "Nebius", 18, SKY], ["C", "Fondo de chips", 12, "#7ee0a8"], ["D", "Fondo Nasdaq 100", 35, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={2} purse={{ worth: "1.132 €", note: "+2,9 %", tone: "g" }} mood={t > 2.5 ? "happy" : "wow"}
      title={<>Ganó <span className="y">Nvidia</span>, la del cuñado</>} src="Encuesta del día 1, recuento del viernes 11 a las 19:58. Precio: Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: (n / 46) * 330 * grow, background: letter === "A" ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: letter === "A" ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="apertura" how="rise" className="card" style={{ left: 540, top: 0, width: 310, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" size={44} /> &nbsp;Compra</span>
        <span className="num" style={{ marginTop: 8, fontSize: 64 }}>125,73 $</span>
        <span className="lab">Viernes, 15:30</span>
      </In>
      <In say="pico" tilt={-4} className="tag amber" style={{ left: 560, top: 214, fontSize: 24 }}>8,593 acciones</In>
      <In say="asesor" tilt={3} className="tag" style={{ left: 540, top: 290, fontSize: 21, background: "#fff6e5", color: "#15132b" }}>Cuñado · «tu asesor»</In>
    </Frame>
  );
};
