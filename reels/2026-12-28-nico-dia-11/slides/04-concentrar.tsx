// What Nico does not know yet: concentration. At 15:47 in Madrid on Mon 28 Dec 2026 (Yahoo Finance, data/series.js; EURUSD 1.0675) his
// 2,178.83 euros are Nvidia 1,644.63 (75 %), Anthropic 318.46 (15 %), Oracle 115.75 (5 %) and cash 100 (5 %): three companies, all
// tied to AI. Today the S&P 500 is 7,386.16 against Thursday's close 7,430.93 (-0.6 %); his savings were 2,229.7 euros at Thursday's
// closes (with the euro at 1.0675) and are 2,178.83 (-2.3 %). His mother's question at dessert is the characters'.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, DOWN, Frame, In, SKY, ease } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
const PARTS: [string, number, string][] = [["Nvidia", 75, AMBER], ["Anthropic", 15, SKY], ["Oracle", 5, "#7ee0a8"], ["Sin invertir", 5, "#b9b4dc"]];
export default () => {
  const g = ease(useProgress("apuesta.", 1.2));
  const h = ease(useProgress("Hoy", 1.0));
  let x = 0;
  return (
    <Frame day={11} purse={{ worth: "2.179 €", note: "+8,9 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Lunes 28, 15:47 de España, frente al cierre del jueves. Yahoo Finance.">
      <In say="madre" how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "10px 22px" }}>
        <span style={head}>SU MADRE, EN EL POSTRE</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 30, lineHeight: 1.12, letterSpacing: "-0.02em" }}>«¿Y no tienes nada que no sea de ordenadores?»</span>
      </In>
      <In say="Tres" how="rise" className="card dark" style={{ left: 0, top: 112, width: 850, padding: "10px 22px" }}>
        <span style={{ ...head, color: AMBER }}>SUS AHORROS, POR PARTES</span>
        <div style={{ position: "relative", height: 50, marginTop: 8 }}>
          {PARTS.map(([name, pct, color]) => {
            const w = (pct / 100) * 800 * g, left = x; x += w;
            return <div key={name} style={{ position: "absolute", left, top: 0, width: Math.max(0, w - 3), height: 50, background: color, borderRadius: 6, overflow: "hidden" }}>
              {pct >= 50 && <b style={{ position: "absolute", left: 12, top: 10, fontWeight: 900, fontSize: 24, color: "#15132b", whiteSpace: "nowrap" }}>{name} {pct} %</b>}
            </div>;
          })}
        </div>
        <span style={{ display: "block", marginTop: 6, fontFamily: "JetBrains Mono, monospace", fontSize: 15, color: "#b9b4dc" }}>ANTHROPIC 15 % · ORACLE 5 % · SIN INVERTIR 5 %</span>
      </In>
      <div style={{ position: "absolute", left: 0, top: 262, width: 850, opacity: h }}>
        {([["S&P 500", 0.6, "#b9b4dc", "−0,6 %"], ["Nico", 2.3, DOWN, "−2,3 %"]] as [string, number, string, string][]).map(([n, v, c, txt], i) => (
          <div key={n} style={{ position: "relative", height: 44, marginTop: i ? 4 : 0 }}>
            <span style={{ position: "absolute", left: 0, top: 8, fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 20, color: "#fff6e5" }}>{n}</span>
            <div style={{ position: "absolute", left: 130, top: 4, height: 34, width: (v / 2.3) * 520 * h, background: c, borderRadius: 8 }} />
            <b style={{ position: "absolute", left: 130 + (v / 2.3) * 520 * h + 14, top: 4, fontWeight: 900, fontSize: 26, color: "#fff6e5", whiteSpace: "nowrap" }}>{txt}</b>
          </div>
        ))}
      </div>
    </Frame>
  );
};
