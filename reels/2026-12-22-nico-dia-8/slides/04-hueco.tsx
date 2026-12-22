// What Nico does not know yet: the gap. The regular session closes (22:00 in Madrid) and opens the next day (15:30); news that comes
// in between is in the first price of the next session. Monday 21 Dec 2026 the House passed the AI chip export bills (CNBC, 22 Dec);
// Nvidia closed at 141.44 $ and opened on Tuesday at 135.02 $ (-4.5 %, Yahoo Finance, data/series.js). Nico's trades are done at the
// open (series/nico/state.json), right after a gap if there is one.
import React from "react";
import { AMBER, DOWN, Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
const steps: [string, string, string, string][] = [["cierra,", "LUN 22:00", "Cierre", "141,44 $"], ["llega", "LUN", "La ley, 331 a 0", "La bolsa, cerrada"], ["siguiente", "MAR 15:30", "Apertura", "135,02 $"]];
export default () => (
  <Frame day={8} purse={{ worth: "1.819 €", note: "+7,0 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Yahoo Finance (hora de España); CNBC, 22 dic.">
    <In say="noticias" how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "12px 22px" }}>
      <span style={head}>EL HUECO DE APERTURA</span>
      <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>La sesión cierra; las noticias, no. El primer precio del día siguiente ya las lleva dentro.</span>
    </In>
    {steps.map(([say, when, what, fig], i) => (
      <In key={when} say={say} how="rise" className="card dark" style={{ left: i * 290, top: 150, width: 270, padding: "10px 18px" }}>
        <span style={{ ...head, color: AMBER }}>{when}</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 24, lineHeight: 1.15 }}>{what}</span>
        <span style={{ display: "block", fontWeight: 900, fontSize: 26, marginTop: 4, color: i === 2 ? DOWN : i === 0 ? "#fff6e5" : "#b9b4dc" }}>{i !== 1 && <Logo name="nvidia" size={22} />} {fig}</span>
      </In>
    ))}
    <In say="hueco." tilt={-3} className="tag" style={{ left: 300, top: 280, fontSize: 22, background: DOWN, color: "#15132b" }}>Hueco: −4,5 %</In>
    <In say="apertura." tilt={2} className="tag amber" style={{ left: 470, top: 320, fontSize: 20 }}>Nico compra justo ahí</In>
  </Frame>
);
