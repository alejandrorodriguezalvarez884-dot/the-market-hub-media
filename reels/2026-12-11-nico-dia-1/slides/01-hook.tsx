// Day 1, the hook: Nico and what his brother-in-law (a made-up character, like Nico) wrote him. The facts under each message:
// S&P 500 -2.91 % on 10 Dec, its largest move since 20 Nov; Nvidia 239.24 (6 Oct, its high of the year) to 125.57 (10 Dec),
// -47.5 % (Yahoo Finance, data/series.js). The first message is on screen from frame 0.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Frame, In, Nico } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const nvidia = useSay("Nvidia");
  return (
    <Frame day={1} purse={{ worth: "1.000 €", note: "sin invertir" }} lamp={250}>
      <h1>Nico sabe de bolsa <span className="y">lo justo</span></h1>
      <div className="phone" style={{ left: 440, top: 660, width: 490, height: 550 }}>
        <div className="screen">
          <div className="who"><i>C</i><span>Cuñado<small>Anoche</small></span></div>
          <div className="msg"><p>La bolsa se ha HUNDIDO</p><small>S&amp;P 500: −2,9 % el jueves</small></div>
          <In say="Nvidia" how="rise" className="msg"><p>Nvidia a MITAD de precio</p><small>−47,5 % desde octubre</small></In>
          <In say="precio" how="rise" className="msg"><p>Tú hazme caso, que yo de esto sé</p></In>
        </div>
      </div>
      <Nico x={50} y={722} size={380} phone mood={t > nvidia + 0.3 ? "wow" : "flat"} look={[0.9, 0.5]} />
      <p className="src" style={{ top: 1244 }}>Cierres del jueves 10 de diciembre de 2026. Yahoo Finance.</p>
    </Frame>
  );
};
