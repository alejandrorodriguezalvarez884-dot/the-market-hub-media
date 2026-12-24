// Day 10, the hook: the count of the day-9 poll read on Thu 24 Dec 2026 at 14:45 UTC by make reelvotes (more Anthropic 0, more
// Nvidia 2, Nasdaq 100 fund 0, no trade 0; no comments; series/nico/state.json): B wins. Nico bought Nvidia with the 100 euros at
// Wednesday's open, the first 5-minute bar of 23 Dec (14:30 UTC): 134.50 $, euro 1.0676 (Yahoo Finance,
// reels/2026-12-23-nico-dia-9/data/series.js): 106.76 $ = 0.7938 shares. Today at 15:46 in Madrid: 142.61 $ (data/series.js), +6.0 %.
// The brother-in-law (Nvidia was his pick on day 1) is a character: he asks to sit next to Nico at tonight's dinner.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Anthropic", 0, AMBER], ["B", "Más Nvidia", 2, SKY], ["C", "Fondo Nasdaq 100", 0, "#7ee0a8"], ["D", "No tocar nada", 0, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={10} purse={{ worth: "2.133 €", note: "+12,3 %", tone: "g" }} mood={t > 7 ? "doubt" : "happy"}
      title={<>Gana <span className="y">Nvidia</span></>} src="Encuesta del día 9, recuento del jueves 24, 15:45. Yahoo Finance, 15:46.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 2) * 330 * grow), background: n === 2 ? SKY : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 2 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="compró" how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "8px 18px" }}>
        <span className="lab"><Logo name="nvidia" size={36} /> &nbsp;Compra, ayer</span>
        <span className="num sm" style={{ fontSize: 44 }}>134,50 $</span>
        <span className="lab" style={{ marginTop: 2, letterSpacing: 0 }}>0,7938 acc. · 100 €</span>
      </In>
      <In say="Hoy" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Hoy, 15:46</span><span className="num sm" style={{ fontSize: 40, color: UP }}>142,61 $ <small style={{ fontSize: 24 }}>+6,0 %</small></span>
      </In>
      <In say="cuñado." tilt={-3} className="tag" style={{ left: 540, top: 272, fontSize: 18, background: "#dff7c8", color: "#15132b" }}>Cuñado: «Nvidia era mía»</In>
      <In say="cena." tilt={3} className="tag amber" style={{ left: 560, top: 318, fontSize: 18 }}>Cena: a su lado</In>
    </Frame>
  );
};
