// What Nico does not know yet: the lock-up. Those who held Anthropic before its listing cannot sell for a while; on Tue 5 Jan 2027
// up to 303 million shares can be sold (early holders up to 6 % of theirs); on 15 Dec 2026 another 303 million were freed and the
// share rose 4.88 % to 129.22 $ (24/7 Wall St., 21 Dec 2026; The Motley Fool, 22 Dec, names the January lock-ups among Tuesday's
// reasons). Yahoo Finance's close of 15 Dec, 129.22, in data/series.js.
import React from "react";
import { AMBER, Frame, In, Logo, UP } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
const steps: [string, string, string, string, string][] = [
  ["dentro", "ANTES DE SALIR", "Los inversores de antes", "No pueden vender", "#b9b4dc"],
  ["quince", "15 DIC", "303 millones libres", "La acción: +4,9 %", UP],
  ["cinco", "5 ENE", "Hasta 303 millones", "Se pueden vender", AMBER],
];
export default () => (
  <Frame day={9} purse={{ worth: "1.939 €", note: "+7,7 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="24/7 Wall St., 21 dic.; The Motley Fool, 22 dic.; Yahoo Finance.">
    <In say="lock-up." how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "12px 22px" }}>
      <span style={head}>EL LOCK-UP</span>
      <span style={{ display: "block", fontWeight: 800, fontSize: 31, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Nico creía que las acciones que hay son las que hay. Los de dentro esperan a que se abra el candado.</span>
    </In>
    {steps.map(([say, when, what, fig, color], i) => (
      <In key={when} say={say} how="rise" className="card dark" style={{ left: i * 290, top: 160, width: 270, padding: "10px 18px" }}>
        <span style={{ ...head, color: AMBER }}>{when}</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 24, lineHeight: 1.15 }}>{what}</span>
        <span style={{ display: "block", fontWeight: 900, fontSize: 24, marginTop: 4, color }}>{fig}</span>
      </In>
    ))}
    <In say="subió." tilt={-3} className="tag" style={{ left: 300, top: 300, fontSize: 20, background: "#fff6e5", color: "#15132b" }}><Logo name="anthropic" size={20} /> Nico tiene 2,1972 acciones</In>
  </Frame>
);
