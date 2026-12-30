// Day 13, the hook: the count of the day-12 poll read on Wed 30 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 4, more
// Anthropic 3, bond fund 1, no trade 2; no comments; series/nico/state.json): A wins. Nico bought Nvidia with the 100 euros at
// Tuesday's open, the first 5-minute bar of 29 Dec (14:30 UTC): 142.87 $, the session's high, euro 1.0684 (Yahoo Finance,
// data/series.js): 106.84 $ = 0.7478 shares. Tuesday's close 140.11 $ (-1.9 % on the buy). The brother-in-law's silence is the character's.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 4, AMBER], ["B", "Más Anthropic", 3, SKY], ["C", "Fondo de bonos", 1, "#7ee0a8"], ["D", "No tocar nada", 2, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={13} purse={{ worth: "2.375 €", note: "+8,0 %", tone: "g" }} mood={t > 5 ? "doubt" : "happy"}
      title={<>Gana <span className="y">más Nvidia</span></>} src="Encuesta del día 12, recuento del miércoles 30, 15:45. Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 4) * 330 * grow), background: n === 4 ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 4 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="compró" how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "8px 18px" }}>
        <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Compra</span>
        <span className="num sm" style={{ fontSize: 44 }}>142,87 $</span>
        <span className="lab" style={{ marginTop: 2, letterSpacing: 0 }}>Martes · 0,7478 acc.</span>
      </In>
      <In say="alto" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Cierre del martes</span><span className="num sm" style={{ fontSize: 40, color: DOWN }}>140,11 $ <small style={{ fontSize: 24 }}>−1,9 %</small></span>
      </In>
      <In say="cuñado" tilt={-3} className="tag" style={{ left: 520, top: 290, fontSize: 19, background: "#fff6e5", color: "#15132b" }}>Cuñado: en línea, sin escribir</In>
    </Frame>
  );
};
