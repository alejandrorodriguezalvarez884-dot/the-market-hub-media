// Day 9, the hook: the count of the day-8 poll read on Wed 23 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 1, more
// Anthropic 4, chip fund 0, sell everything 0; no comments; series/nico/state.json): B wins. Nico bought Anthropic with the 100 euros
// at Tuesday's open, the first 5-minute bar of 22 Dec (14:30 UTC): 145.56 $, euro 1.0711 (Yahoo Finance, data/series.js): 107.11 $ =
// 0.7358 shares. Tuesday's close 137.85 $ (The Motley Fool; Yahoo Finance). The screenshot (Monday's close, 148.50) is the
// brother-in-law's, a character: he deleted it on Tuesday and sends it again today.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, DOWN, Frame, In, Logo, SKY, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 1, AMBER], ["B", "Más Anthropic", 4, SKY], ["C", "Fondo de chips", 0, "#7ee0a8"], ["D", "Venderlo todo", 0, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood={t > 6 ? "doubt" : "wow"}
      title={<>Otra vez <span className="y">Anthropic</span></>} src="Encuesta del día 8, recuento del miércoles 23, 15:45. Yahoo Finance; Motley Fool.">
      <div style={{ position: "absolute", left: 0, top: 0, width: 500 }}>
        {VOTES.map(([letter, name, n, color], i) => (
          <div key={letter} style={{ position: "absolute", left: 0, top: i * 84, width: 500, height: 70 }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 54, height: 54, borderRadius: "50%", background: color, color: "#15132b", fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "54px" }}>{letter}</span>
            <div style={{ position: "absolute", left: 66, top: 8, height: 54, width: Math.max(8, (n / 4) * 330 * grow), background: n === 4 ? SKY : "rgba(255,246,229,0.22)", borderRadius: 10 }} />
            <span style={{ position: "absolute", left: 80, top: 18, fontWeight: 800, fontSize: 24, color: n === 4 ? "#15132b" : "#fff6e5", whiteSpace: "nowrap" }}>{name}</span>
            <b style={{ position: "absolute", left: 420, top: 12, fontWeight: 900, fontSize: 38, color: "#fff6e5" }}>{Math.round(n * grow)}</b>
          </div>
        ))}
      </div>
      <In say="compró" how="rise" className="card" style={{ left: 530, top: 0, width: 320, padding: "8px 18px" }}>
        <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Compra · martes</span>
        <span className="num sm" style={{ fontSize: 44 }}>145,56 $</span>
        <span className="lab" style={{ marginTop: 2 }}>0,7358 acciones · 100 €</span>
      </In>
      <In say="Cerró" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Cierre del martes</span><span className="num sm" style={{ fontSize: 40, color: DOWN }}>137,85 $</span>
      </In>
      <In say="captura." tilt={-3} className="tag" style={{ left: 540, top: 272, fontSize: 18, background: "#dff7c8", color: "#15132b" }}>Cuñado: [captura] «¿Lo veis?»</In>
      <In say="lunes." tilt={3} className="tag amber" style={{ left: 560, top: 318, fontSize: 18 }}>La misma. La del lunes</In>
    </Frame>
  );
};
