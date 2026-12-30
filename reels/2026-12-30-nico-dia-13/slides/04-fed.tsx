// What Nico does not know yet: the Federal Reserve, the US central bank, sets what borrowing costs. At its 8-9 Dec meeting it raised
// its target range by a quarter point to 4 %-4.25 % (Stock Titan, 29 Dec); per CNBC, traders price an 85 % chance of another
// quarter-point rise at the 26-27 Jan meeting (CME FedWatch); the minutes of the December meeting come out today at 14:00 in New
// York, 20:00 in Madrid (Stock Titan, 30 Dec). His mother's question (minute forty of the course) and his rapper are the characters'.
import React from "react";
import { useProgress } from "@mh/kit";
import { AMBER, Frame, In, ease } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
export default () => {
  const g = ease(useProgress("ochenta", 1.4));
  return (
    <Frame day={13} purse={{ worth: "2.375 €", note: "+8,0 %", tone: "g" }} mood="doubt" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Fed: rango 4-4,25 %; 85 % a una subida en enero (CME FedWatch, CNBC). Stock Titan.">
      <In say="madre," how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "10px 22px" }}>
        <span style={head}>SU MADRE, MINUTO 40 DEL CURSO</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.12, letterSpacing: "-0.02em" }}>«Nico, ¿qué es la Fed?»</span>
      </In>
      <In say="rapero." tilt={-4} className="tag" style={{ left: 560, top: 30, fontSize: 20, background: "#ff5a4d", color: "#15132b", zIndex: 3 }}>Nico: «¿Un rapero?»</In>
      <In say="banco" how="rise" className="card dark" style={{ left: 0, top: 112, width: 410, padding: "10px 20px" }}>
        <span className="lab" style={{ color: AMBER, fontSize: 15, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>Banco central de EE. UU.</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 28, lineHeight: 1.15, color: "#fff6e5" }}>Decide cuánto cuesta pedir dinero</span>
      </In>
      <In say="dinero." how="rise" className="card" style={{ left: 430, top: 112, width: 420, padding: "8px 20px" }}>
        <span style={head}>SU TIPO, DESDE DICIEMBRE</span>
        <span style={{ display: "block", fontWeight: 900, fontSize: 46, color: "#15132b" }}>4–4,25 %</span>
      </In>
      <div className="card" style={{ position: "absolute", left: 0, top: 254, width: 560, padding: "8px 20px", opacity: g }}>
        <span style={head}>¿OTRA SUBIDA EN ENERO? EL MERCADO</span>
        <div style={{ position: "relative", height: 40, marginTop: 6, background: "rgba(21,19,43,0.1)", borderRadius: 10 }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${85 * g}%`, background: AMBER, borderRadius: 10 }} />
          <b style={{ position: "absolute", left: 14, top: 2, fontSize: 30, fontWeight: 900, color: "#15132b" }}>{Math.round(85 * g)} %</b>
        </div>
      </div>
      <In say="ocho," tilt={3} className="tag amber" style={{ left: 590, top: 282, fontSize: 19 }}>Hoy, 20:00: sus actas</In>
    </Frame>
  );
};
