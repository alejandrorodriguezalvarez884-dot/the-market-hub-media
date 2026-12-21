// Day 7, the hook: the count of the day-6 poll read on Mon 21 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 2, Micron 1,
// more Oracle 2, sell everything 1; no comment voted a letter; series/nico/state.json): a tie, so no trade on Friday. What the
// 100 euros would be at 15:45 in Madrid on Monday (Yahoo Finance, data/series.js): bought at Friday's first 5-minute bar (euro
// 1.0689, 106.89 $), Nvidia 135.95 -> 142.26 = 104.4 euros at 1.0714; Oracle 120.13 -> 122.69 = 101.9 euros.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 2, AMBER], ["B", "Micron", 1, SKY], ["C", "Más Oracle", 2, "#7ee0a8"], ["D", "Venderlo todo", 1, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  const tie = ease(useProgress("Empate.", 0.5));
  return (
    <Frame day={7} purse={{ worth: "1.802 €", note: "+12,6 %", tone: "g" }} mood={t > 3 ? "doubt" : "wow"}
      title={<><span className="y">Empate</span>: Nico no compra</>} src="Encuesta del día 6, recuento del lunes 21, 15:45. Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 2) * 300 * grow), background: n === 2 ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 2 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
        <div style={{ position: "absolute", left: 380, top: 6, width: 30, height: 228, border: `4px dashed ${AMBER}`, borderLeft: "none", borderRadius: "0 14px 14px 0", opacity: tie }} />
      </div>
      <In say="moneda" tilt={-4} className="tag" style={{ left: 530, top: 0, fontSize: 20, background: "#fff6e5", color: "#15132b" }}>La moneda: de canto</In>
      <In say="Nvidia#2" how="rise" className="card" style={{ left: 530, top: 54, width: 320, padding: "6px 18px" }}>
        <span className="lab"><Logo name="nvidia" size={34} /> &nbsp;En Nvidia</span><span className="num sm" style={{ fontSize: 40, color: "#16915a" }}>104 €</span>
      </In>
      <In say="Oracle#2" how="rise" className="card" style={{ left: 530, top: 166, width: 320, padding: "6px 18px" }}>
        <span className="lab"><Logo name="oracle" size={34} /> &nbsp;En Oracle</span><span className="num sm" style={{ fontSize: 40, color: "#16915a" }}>102 €</span>
      </In>
      <In say="Quietos," tilt={3} className="tag amber" style={{ left: 560, top: 290, fontSize: 24 }}>Quietos · 100 €</In>
    </Frame>
  );
};
