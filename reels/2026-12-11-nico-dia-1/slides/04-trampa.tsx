// What Nico does not know yet: a fall of 47.5 % (239.24 to 125.57) needs a rise of 90.5 % (125.57 to 239.24) to be undone.
// Nvidia's closes of 6 Oct and 10 Dec 2026 (Yahoo Finance, data/series.js); the bars are as tall as the two prices.
import React from "react";
import { useProgress } from "@mh/kit";
import { DOWN, Frame, In, UP, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const first = ease(useProgress(0.1, 0.7));
  const second = ease(useProgress("mitad", 0.7));
  const H = 280, low = H * (125.57 / 239.24);
  const mono: React.CSSProperties = { position: "absolute", fontSize: 21, color: "#b9b4dc", fontFamily: "JetBrains Mono, monospace", fontWeight: 700 };
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} mood="doubt" title={<>Lo que Nico <span className="y">aún no sabe</span></>} src="Cierres de Nvidia del 6 de octubre y del 10 de diciembre de 2026. Yahoo Finance.">
      <svg viewBox="0 0 420 360" width="420" height="360" style={{ position: "absolute", left: 10, top: 0 }}>
        <rect x="24" y={316 - H * first} width="150" height={H * first} rx="14" fill="#fff6e5" />
        <rect x="236" y={316 - low * second} width="150" height={low * second} rx="14" fill="#ffb020" />
        <line x1="0" x2="420" y1="318" y2="318" stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
        <text x="99" y="350" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="21" fill="#b9b4dc">6 OCT.</text>
        <text x="311" y="350" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="21" fill="#b9b4dc">AYER</text>
        <text x="99" y={316 - H * first + 50} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="42" fill="#15132b" opacity={first}>239 $</text>
        <text x="311" y={316 - low * second + 50} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="42" fill="#15132b" opacity={second}>125 $</text>
      </svg>
      <In say="cuarenta" className="tag" style={{ left: 470, top: 40, background: DOWN, color: "#15132b", fontSize: 40 }}>▼ −47,5 %</In>
      <In say="cuarenta" how="rise" style={{ ...mono, left: 474, top: 108 }}>LO QUE CAYÓ</In>
      <In say="noventa" className="tag" style={{ left: 470, top: 180, background: UP, color: "#15132b", fontSize: 40 }}>▲ +90,5 %</In>
      <In say="noventa" how="rise" style={{ ...mono, left: 474, top: 248 }}>PARA VOLVER AL MÁXIMO</In>
    </Frame>
  );
};
