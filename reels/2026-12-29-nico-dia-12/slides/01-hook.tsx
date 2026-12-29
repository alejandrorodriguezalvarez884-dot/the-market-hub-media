// Day 12, the hook: the count of the day-11 poll read on Tue 29 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 11, more
// Anthropic 4, S&P 500 fund 6, sell everything 3; no comments; series/nico/state.json): A wins. Nico bought Nvidia with the 100 euros at
// Monday's open, the first 5-minute bar of 28 Dec (14:30 UTC): 139.40 $, euro 1.0678 (Yahoo Finance, data/series.js): 106.78 $ =
// 0.7660 shares. Monday's close 141.85 $ (+1.8 % on the buy); today at 15:47 in Madrid 141.34 $ (+1.4 %).
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 11, AMBER], ["B", "Más Anthropic", 4, SKY], ["C", "Fondo S&P 500", 6, "#7ee0a8"], ["D", "Venderlo todo", 3, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={12} purse={{ worth: "2.321 €", note: "+10,5 %", tone: "g" }} mood={t > 6 ? "wow" : "happy"}
      title={<>Otra vez <span className="y">más Nvidia</span></>} src="Encuesta del día 11, recuento del martes 29, 15:45. Yahoo Finance.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 11) * 330 * grow), background: n === 11 ? AMBER : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 11 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="compró" how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "8px 18px" }}>
        <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Compra, lunes</span>
        <span className="num sm" style={{ fontSize: 44 }}>139,40 $</span>
        <span className="lab" style={{ marginTop: 2, letterSpacing: 0 }}>0,7660 acc. · 100 €</span>
      </In>
      <In say="cerró" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Cierre del lunes</span><span className="num sm" style={{ fontSize: 40, color: UP }}>141,85 $ <small style={{ fontSize: 24 }}>+1,8 %</small></span>
      </In>
      <In say="caía." tilt={-3} className="tag" style={{ left: 560, top: 290, fontSize: 19, background: "#ff5a4d", color: "#15132b" }}>A las 15:30: cayendo</In>
    </Frame>
  );
};
