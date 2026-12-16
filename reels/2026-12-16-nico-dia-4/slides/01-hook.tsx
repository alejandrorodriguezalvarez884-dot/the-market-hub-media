// Day 4, the hook: the count of the day-3 poll read on Wed 16 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 23, more Oracle 9,
// chip fund 5, sell everything 3; series/nico/state.json), and the trade: Nvidia at the first 5-minute bar of Tue 15 Dec, 122.93 $,
// 0.8748 shares for 100 euros at 1.0754 dollars a euro; Tuesday's close 119.22, -3.0 % from that price (Yahoo Finance, data/series.js).
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Oracle", 9, AMBER], ["B", "Más Nvidia", 23, SKY], ["C", "Fondo de chips", 5, "#7ee0a8"], ["D", "Venderlo todo", 3, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={4} purse={{ worth: "1.297 €", note: "−0,3 %", tone: "r" }} mood={t > 2.5 ? "happy" : "wow"}
      title={<>Ganó <span className="y">más Nvidia</span></>} src="Encuesta del día 3, recuento del miércoles 16 a las 15:45. Precio: Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 23) * 330 * grow), background: letter === "B" ? SKY : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: letter === "B" ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="apertura" how="rise" className="card" style={{ left: 540, top: 0, width: 310, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" size={44} /> &nbsp;Compra</span>
        <span className="num" style={{ marginTop: 8, fontSize: 64 }}>122,93 $</span>
        <span className="lab">Martes, 15:30</span>
      </In>
      <In say="martes," tilt={-4} className="tag amber" style={{ left: 560, top: 190, fontSize: 24 }}>0,8748 acciones</In>
      <In say="celebró." tilt={3} className="tag" style={{ left: 540, top: 246, fontSize: 21, background: "#fff6e5", color: "#15132b" }}>Cuñado · «¿Lo veis?»</In>
      <In say="cierre," tilt={-3} className="tag" style={{ left: 560, top: 300, fontSize: 21, background: DOWN, color: "#15132b" }}>Cierre martes · −3,0 %</In>
    </Frame>
  );
};
