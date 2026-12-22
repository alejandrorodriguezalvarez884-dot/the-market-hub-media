// Day 8, the hook: the count of the day-7 poll read on Tue 22 Dec 2026 at 14:45 UTC by make reelvotes (more Nvidia 1, Anthropic 4,
// more Oracle 0, no trade 2; no comments; series/nico/state.json): B wins. Nico bought Anthropic at Monday's open, the first 5-minute
// bar of 21 Dec (14:30 UTC): 146.59 $, euro 1.0711 (Yahoo Finance, data/series.js): 200 euros = 214.22 $ = 1.4614 shares. Monday's
// close 148.50 $ (Yahoo Finance, daily close). The screenshot and its deletion are the brother-in-law's, a character.
import React from "react";
import { useProgress, useSeconds } from "@mh/kit";
import { AMBER, Frame, In, Logo, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const VOTES: [string, string, number, string][] = [["A", "Más Nvidia", 1, AMBER], ["B", "Anthropic", 4, SKY], ["C", "Más Oracle", 0, "#7ee0a8"], ["D", "No tocar nada", 2, "#ff9fc0"]];

export default () => {
  const t = useSeconds();
  const grow = ease(useProgress(0, 1.2));
  return (
    <Frame day={8} purse={{ worth: "1.819 €", note: "+7,0 %", tone: "g" }} mood={t > 6 ? "doubt" : "wow"}
      title={<>Gana <span className="y">Anthropic</span></>} src="Encuesta del día 7, recuento del martes 22, 15:45. Yahoo Finance.">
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
        <span className="lab"><Logo name="anthropic" size={30} /> &nbsp;Compra · lunes</span>
        <span className="num sm" style={{ fontSize: 44 }}>146,59 $</span>
        <span className="lab" style={{ marginTop: 2 }}>1,4614 acciones · 200 €</span>
      </In>
      <In say="Cerró" how="rise" className="card dark" style={{ left: 530, top: 160, width: 320, padding: "6px 18px" }}>
        <span className="lab">Cierre del lunes</span><span className="num sm" style={{ fontSize: 40, color: UP }}>148,50 $</span>
      </In>
      <In say="captura." tilt={-3} className="tag" style={{ left: 540, top: 272, fontSize: 18, background: "#dff7c8", color: "#15132b" }}>Cuñado: [captura] «¿Lo veis?»</In>
      <In say="borrado." tilt={3} className="tag amber" style={{ left: 560, top: 318, fontSize: 18 }}>Mensaje eliminado</In>
    </Frame>
  );
};
