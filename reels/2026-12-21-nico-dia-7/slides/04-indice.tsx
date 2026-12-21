// What Nico does not know yet: an index fund does not choose, it copies a list. Nasdaq announced on 11 Dec 2026 that Anthropic joins
// the Nasdaq 100 before Monday 21 Dec's open; funds that track it, like Invesco's QQQ, must own it that day and often buy in Friday's
// closing auction (The Motley Fool, 18 Dec). JPMorgan estimates a 2.78 % weight and about 12.8 bn $ of passive buying; investors
// often price in that demand beforehand, which limits the gain when the stock joins (Yahoo Finance, 21 Dec).
import React from "react";
import { AMBER, Frame, In, Logo } from "../../../remotion/src/series/nico/nico";

const head = { display: "block", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: "#6b668f", letterSpacing: "0.04em" } as const;
const steps: [string, string, string][] = [["once", "11 DIC", "Nasdaq lo anuncia"], ["compraron", "VIE 18", "Los fondos compran al cierre"], ["Hoy", "LUN 21", "Dentro. Compra hecha"]];
export default () => (
  <Frame day={7} purse={{ worth: "1.802 €", note: "+12,6 %", tone: "g" }} mood="think" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="The Motley Fool, 18 dic.; Yahoo Finance, 21 dic. (estimación de JPMorgan).">
    <In say="copia" how="rise" className="card" style={{ left: 0, top: 0, width: 850, padding: "12px 22px" }}>
      <span style={head}>UN FONDO INDEXADO</span>
      <span style={{ display: "block", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>No elige: copia la lista del Nasdaq 100. Si <Logo name="anthropic" size={30} /> Anthropic entra, la compra.</span>
    </In>
    {steps.map(([say, when, what], i) => (
      <In key={when} say={say} how="rise" className="card dark" style={{ left: i * 290, top: 140, width: 270, padding: "10px 18px" }}>
        <span style={{ ...head, color: AMBER }}>{when}</span>
        <span style={{ display: "block", fontWeight: 800, fontSize: 24, lineHeight: 1.15 }}>{what}</span>
      </In>
    ))}
    <In say="cierre." tilt={-3} className="tag" style={{ left: 300, top: 252, fontSize: 17, background: "#fff6e5", color: "#15132b" }}>JPMorgan: ~12.800 M $</In>
    <In say="precio." tilt={2} className="tag amber" style={{ left: 200, top: 304, fontSize: 24 }}>Ya estaba en el precio</In>
  </Frame>
);
