// What Nico does not know yet: a bond is lending money to a state. The US 10-year Treasury yield (^TNX, Yahoo Finance, data/series.js)
// closed Monday 28 Dec 2026 at 5.036 % and was 5.068 % at 15:32 in Madrid on Tuesday 29 (5.06 % at 9:01 New York time and, per Reuters,
// rising yields dampened sentiment: Stock Titan, 29 Dec). His mother's question (minute thirty of the course) is the characters'.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, Frame, In, SKY, UP, ease } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
export default () => {
  const g = ease(useProgress("prestarle", 1.4));
  return (
    <Frame day={12} purse={{ worth: "2.321 €", note: "+10,5 %", tone: "g" }} mood="doubt" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Bono EE. UU. 10 años: lunes 5,036 %, hoy 5,068 % (15:32). Yahoo; Stock Titan.">
      <In say="madre" how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "10px 22px" }}>
        <span style={head}>SU MADRE, MINUTO 30 DEL CURSO</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.12, letterSpacing: "-0.02em" }}>«Nico, ¿qué es un bono?»</span>
      </In>
      <In say="idea." tilt={-4} className="tag" style={{ left: 600, top: 30, fontSize: 20, background: "#ff5a4d", color: "#15132b", zIndex: 3 }}>Nico: ni idea</In>
      <div style={{ position: "absolute", left: 0, top: 112, width: 850, height: 130, opacity: g }}>
        <div className="card dark" style={{ position: "absolute", left: 0, top: 0, width: 230, padding: "10px 18px", textAlign: "center" }}>
          <span className="lab" style={{ color: AMBER }}>Tú</span><span className="num sm" style={{ fontSize: 34 }}>Prestas</span>
        </div>
        <svg width="380" height="110" style={{ position: "absolute", left: 235, top: 0 }}>
          <line x1="10" x2={10 + 340 * g} y1="34" y2="34" stroke={AMBER} strokeWidth="6" strokeLinecap="round" />
          <polygon points={`${14 + 340 * g},34 ${-6 + 340 * g},22 ${-6 + 340 * g},46`} fill={AMBER} />
          <line x1="360" x2={360 - 340 * g} y1="80" y2="80" stroke={UP} strokeWidth="6" strokeLinecap="round" />
          <polygon points={`${356 - 340 * g},80 ${376 - 340 * g},68 ${376 - 340 * g},92`} fill={UP} />
        </svg>
        <div className="card dark" style={{ position: "absolute", left: 620, top: 0, width: 230, padding: "10px 18px", textAlign: "center" }}>
          <span className="lab" style={{ color: SKY }}>El Estado</span><span className="num sm" style={{ fontSize: 34 }}>Te paga</span>
        </div>
      </div>
      <In say="cinco" how="rise" className="card" style={{ left: 0, top: 254, width: 520, padding: "8px 22px" }}>
        <span style={head}>EE. UU., A 10 AÑOS, HOY</span>
        <span style={{ display: "block", fontWeight: 900, fontSize: 46, color: "#16915a" }}>5,07 % <small style={{ fontSize: 22, color: "#6b668f" }}>al año</small></span>
      </In>
      <In say="frena" tilt={3} className="tag amber" style={{ left: 560, top: 286, fontSize: 19 }}>Sube: frena a la bolsa</In>
    </Frame>
  );
};
