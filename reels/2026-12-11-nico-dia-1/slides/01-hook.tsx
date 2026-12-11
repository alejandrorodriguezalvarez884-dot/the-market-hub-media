// Day 1, the hook: Nico and the headlines he read. S&P 500 -2.91 % on 10 Dec, its largest move since 20 Nov; Nvidia 239.24 (6 Oct,
// its high of the year) to 125.57 (10 Dec), -47.5 % (Yahoo Finance, data/series.js). The first headline is on screen from frame 0.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Frame, In, Nico } from "../../../remotion/src/series/nico/nico";

export default () => {
  const t = useSeconds();
  const nvidia = useSay("Nvidia");
  return (
    <Frame day={1} purse={{ worth: "1.000 $", note: "sin invertir" }} lamp={250}>
      <h1>Nico <span className="y">no sabe nada</span> de bolsa</h1>
      <div className="phone" style={{ left: 440, top: 660, width: 490, height: 550 }}>
        <div className="screen">
          <p className="bar">Titulares · jueves 10 dic.</p>
          <div className="news"><small>Wall Street</small><p>Su peor día desde el 20 de noviembre: S&amp;P 500 <b>−2,9 %</b></p></div>
          <In say="Nvidia" how="rise" className="news"><small>Nvidia</small><p>Vale casi la mitad que en octubre: <b>−47,5 %</b></p></In>
        </div>
      </div>
      <Nico x={50} y={722} size={380} phone mood={t > nvidia + 0.3 ? "wow" : "flat"} look={[0.9, 0.5]} />
      <p className="src" style={{ top: 1244 }}>Cierres del jueves 10 de diciembre de 2026. Yahoo Finance.</p>
    </Frame>
  );
};
