// What Nico does not know yet: a fall of 47.5 % (239.24 to 125.57) needs a rise of 90.5 % (125.57 to 239.24) to be undone.
// Nvidia's closes of 6 Oct and 10 Dec 2026 (Yahoo Finance, data/series.js); the bars are as tall as the two prices.
import React from "react";
import { useProgress } from "@mh/kit";
import { DOWN, Frame, In, Nico, UP, ease } from "../../../remotion/src/series/nico/nico";

export default () => {
  const first = ease(useProgress(0.1, 0.7));
  const second = ease(useProgress("mitad", 0.7));
  const H = 430, low = H * (125.57 / 239.24);
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={540}>
      <h1 className="mid">Lo que Nico <span className="y">aún no sabe</span></h1>
      <div className="card dark" style={{ left: 72, top: 640, width: 560, height: 570 }}>
        <svg viewBox="0 0 508 526" width="508" height="526">
          <rect x="24" y={470 - H * first} width="150" height={H * first} rx="14" fill="#fff6e5" />
          <rect x="330" y={470 - low * second} width="150" height={low * second} rx="14" fill="#ffb020" />
          <line x1="0" x2="508" y1="472" y2="472" stroke="rgba(255,246,229,0.3)" strokeWidth="4" />
          <text x="99" y="512" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="22" fill="#b9b4dc">6 OCT.</text>
          <text x="405" y="512" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="22" fill="#b9b4dc">AYER</text>
          <text x="99" y={470 - H * first + 52} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="44" fill="#15132b" opacity={first}>239 $</text>
          <text x="405" y={470 - low * second + 52} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="44" fill="#15132b" opacity={second}>125 $</text>
        </svg>
        <In say="cuarenta" className="tag" style={{ left: 250, top: 34, background: DOWN, color: "#15132b", fontSize: 34 }}>▼ −47,5 %</In>
        <In say="noventa" className="tag" style={{ left: 250, top: 140, background: UP, color: "#15132b", fontSize: 34 }}>▲ +90,5 %</In>
        <In say="cuarenta" how="rise" style={{ position: "absolute", left: 254, top: 96, fontSize: 21, color: "#b9b4dc", fontFamily: "JetBrains Mono, monospace", fontWeight: 700 }}>LO QUE CAYÓ</In>
        <In say="noventa" how="rise" style={{ position: "absolute", left: 254, top: 202, fontSize: 21, color: "#b9b4dc", fontFamily: "JetBrains Mono, monospace", fontWeight: 700 }}>PARA VOLVER</In>
      </div>
      <Nico x={600} y={790} size={320} mood="think" look={[-0.9, -0.3]} />
      <p className="src" style={{ top: 1232 }}>Cierres de Nvidia del 6 de octubre y del 10 de diciembre de 2026. Yahoo Finance.</p>
    </Frame>
  );
};
